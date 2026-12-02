import { createHash, timingSafeEqual } from 'node:crypto';
import catalog from './insights/features.json' with { type: 'json' };
import published from './insights/published.json' with { type: 'json' };

const site = 'https://helpingwithloveteam.github.io';
const digest = text => createHash('sha256').update(text).digest();
const day = time => new Date(time + 19800000).toISOString().slice(0,10);
const keys = Object.keys(catalog);
const defaults = Object.fromEntries(keys.map(key => [key,published.flags[key] ?? (key !== 'traffic')]));
const reply = (status, data) => new Response(status===204 ? null : JSON.stringify(data), {
  status, headers:{'Content-Type':'application/json','Cache-Control':'no-store','Access-Control-Allow-Origin':site,
  'Access-Control-Allow-Headers':'Authorization, Content-Type','Access-Control-Allow-Methods':'GET, PUT, POST, OPTIONS','Vary':'Origin'}
});

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    const origin = request.headers.get('Origin');
    if (origin && origin !== site) return reply(403,{error:'Origin unavailable'});
    if (request.method === 'OPTIONS') return reply(204);
    if (path.startsWith('/api/admin/')) {
      if (!env.ADMIN_TOKEN || env.ADMIN_TOKEN.length < 24 ||
        !timingSafeEqual(digest(request.headers.get('Authorization') || ''), digest('Bearer '+env.ADMIN_TOKEN)))
        return reply(401,{error:'Enter the publishing token configured on the service.'});
    }
    if (!['/api/settings','/api/visit','/api/traffic','/api/admin/report','/api/admin/settings'].includes(path))
      return reply(404,{error:'Unknown endpoint'});
    return env.TRACKING.get(env.TRACKING.idFromName('dashboard')).fetch(request);
  }
};

export class TrafficStore {
  constructor(ctx) {
    this.store = ctx.storage;
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS visitors(id TEXT PRIMARY KEY, seen INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS seen_index ON visitors(seen);
      CREATE TABLE IF NOT EXISTS daily(day TEXT PRIMARY KEY, visits INTEGER, firsts INTEGER);
      CREATE TABLE IF NOT EXISTS revisions(revision INTEGER PRIMARY KEY, at TEXT, changes TEXT, config TEXT);`);
  }
  settings() {
    const [latest] = this.sql.exec('SELECT config FROM revisions ORDER BY revision DESC LIMIT 1').toArray();
    return latest ? JSON.parse(latest.config) : {revision:0, flags:defaults, tracking:published.tracking ?? true};
  }
  traffic() {
    const [totals] = this.sql.exec('SELECT COALESCE(sum(visits),0) visits, COALESCE(sum(firsts),0) visitors FROM daily').toArray();
    const [active] = this.sql.exec('SELECT count(*) online FROM visitors WHERE seen>=?', Date.now()-120000).toArray();
    return {...totals,...active};
  }
  visit(id) {
    const now=Date.now(), key=digest('giving-visitor/'+id).toString('hex');
    this.store.transactionSync(()=>{
      const [previous]=this.sql.exec('SELECT seen FROM visitors WHERE id=?',key).toArray();
      this.sql.exec('INSERT OR REPLACE INTO visitors VALUES (?,?)',key,now);
      if (!previous || now-previous.seen >= 1800000)
        this.sql.exec('INSERT INTO daily VALUES (?,1,?) ON CONFLICT(day) DO UPDATE SET visits=visits+1, firsts=firsts+excluded.firsts',day(now),previous?0:1);
    });
  }
  publish(input,cfg) {
    if (cfg.revision!==input?.revision) return reply(409,{error:'Reload published settings before editing.'});
    if (typeof input.tracking!=='boolean' || !input.flags || Object.keys(input.flags).length!==keys.length ||
      keys.some(k=>typeof input.flags[k]!=='boolean')) return reply(400,{error:'Incomplete settings'});
    const changes=keys.filter(k=>input.flags[k]!==cfg.flags[k]).map(k=>catalog[k]+(input.flags[k]?' on':' off'));
    if (cfg.tracking!==input.tracking) changes.push('Visitor collection '+(input.tracking?'on':'off'));
    if (!changes.length) return reply(200,cfg);
    const saved={revision:cfg.revision+1,flags:input.flags,tracking:input.tracking};
    this.sql.exec('INSERT INTO revisions VALUES (?,?,?,?)',saved.revision,new Date().toISOString(),changes.join(', '),JSON.stringify(saved));
    return reply(200,saved);
  }
  async fetch(request) {
    const path=new URL(request.url).pathname;
    if (request.method==='GET') {
      const cfg=this.settings();
      if (path==='/api/settings') return reply(200,cfg);
      if (path==='/api/traffic') return cfg.tracking && cfg.flags.traffic ? reply(200,this.traffic()) : reply(403,{error:'Public counts disabled'});
      if (path==='/api/admin/report') return reply(200,{...this.traffic(),settings:cfg,
        daily:this.sql.exec('SELECT * FROM daily WHERE day>=? ORDER BY day DESC',day(Date.now()-29*86400000)).toArray(),
        history:this.sql.exec('SELECT revision, at, changes FROM revisions ORDER BY revision DESC LIMIT 20').toArray()});
    }
    const visit=path==='/api/visit' && request.method==='POST';
    if (!visit && !(path==='/api/admin/settings' && request.method==='PUT')) return reply(405,{error:'Method unavailable'});
    let input;
    try {
      const reader=request.body.getReader(), decoder=new TextDecoder();let length=0,text='';
      while(true){const {done,value}=await reader.read();if(done)break;length+=value.length;
        if(length>12000){await reader.cancel();return reply(413,{error:'Payload too large'});}
        text+=decoder.decode(value,{stream:true});}
      input=JSON.parse(text+decoder.decode());
    } catch {return reply(400,{error:'Invalid JSON'});}
    const cfg=this.settings();
    if (!visit) return this.publish(input,cfg);
    if (!cfg.tracking) return reply(204);
    if(typeof input?.id!=='string'||!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(input.id))
      return reply(400,{error:'Invalid visitor ID'});
    this.visit(input.id);
    return reply(204);
  }
}
