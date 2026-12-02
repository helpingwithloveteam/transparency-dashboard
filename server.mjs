import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { createHash, timingSafeEqual } from 'node:crypto';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const directory = process.env.DATA_DIR || path.join(root, 'private-data');
mkdirSync(directory, {recursive:true});
const db = new DatabaseSync(path.join(directory, 'giving.sqlite'));
db.exec(`PRAGMA journal_mode=WAL;
  CREATE TABLE IF NOT EXISTS config (id INTEGER PRIMARY KEY, revision INTEGER, value TEXT);
  CREATE TABLE IF NOT EXISTS visitors (id TEXT PRIMARY KEY, last_seen INTEGER);
  CREATE INDEX IF NOT EXISTS seen ON visitors(last_seen);
  CREATE TABLE IF NOT EXISTS daily (day TEXT PRIMARY KEY, visits INTEGER, firsts INTEGER);
  CREATE TABLE IF NOT EXISTS history (revision INTEGER PRIMARY KEY, at TEXT, changes TEXT);`);
const catalog = JSON.parse(readFileSync(path.join(root,'insights/features.json')));
const defaults = Object.fromEntries(Object.keys(catalog).map(k=>[k,true]));
defaults.traffic = false;
function settings() {
  const row = db.prepare('SELECT * FROM config WHERE id=1').get();
  return {revision: row?.revision || 0, flags:{...defaults,...JSON.parse(row?.value || '{}').flags}, tracking:JSON.parse(row?.value || '{}').tracking ?? true};
}
const dayOf = time => new Date(time + 19800000).toISOString().slice(0,10);
const minute = 60000;
function traffic() {
  const now = Date.now();
  return {
    online:db.prepare('SELECT COUNT(*) n FROM visitors WHERE last_seen>=?').get(now-2*minute).n,
    visitors:db.prepare('SELECT COUNT(*) n FROM visitors').get().n,
    visits:db.prepare('SELECT COALESCE(SUM(visits),0) n FROM daily').get().n
  };
}
function heartbeat(id) {
  const now = Date.now();
  const key = createHash('sha256').update('giving-visitor/'+id).digest('hex');
  db.exec('BEGIN IMMEDIATE');
  try {
    const previous = db.prepare('SELECT last_seen FROM visitors WHERE id=?').get(key);
    db.prepare('INSERT INTO visitors VALUES (?,?) ON CONFLICT(id) DO UPDATE SET last_seen=excluded.last_seen').run(key,now);
    if (!previous || now-previous.last_seen>=30*minute)
      db.prepare('INSERT INTO daily VALUES (?,?,?) ON CONFLICT(day) DO UPDATE SET visits=visits+1, firsts=firsts+excluded.firsts').run(dayOf(now),1,previous?0:1);
    db.exec('COMMIT');
  } catch(e) {db.exec('ROLLBACK'); throw e;}
}
const digest = val => createHash('sha256').update(val).digest();
const adminKey = process.env.ADMIN_TOKEN || '';
const staticFiles = new Set(['index.html','script.js','donations.json','.nojekyll','style.css','responsive.css','animations.css','theme.css','insights/archive.json','insights/published.json','insights/features.json','insights/connection.js','insights/interface.js','insights/interface.css']);
const types = {'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css'};
http.createServer(async(req,res)=>{
  const url = new URL(req.url,'http://localhost');
  const send = (s,b) => {res.writeHead(s,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(b));};
  try {
    if (!url.pathname.startsWith('/api/')) {
      const name = url.pathname.slice(1) || 'index.html';
      if (req.method!=='GET' || !staticFiles.has(name)) return send(404,{error:'Page unavailable'});
      res.writeHead(200,{'Content-Type':types[path.extname(name)] || 'text/plain'});return res.end(readFileSync(path.join(root,name)));
    }
    const origin=req.headers.origin;
    if(origin && origin!==process.env.SITE_ORIGIN && !['http://'+req.headers.host,'https://'+req.headers.host].includes(origin)) return send(403,{error:'Origin unavailable'});
    if(origin) res.setHeader('Access-Control-Allow-Origin',origin);
    res.setHeader('Vary','Origin');
    if(req.method==='OPTIONS'){
      res.setHeader('Access-Control-Allow-Methods','GET, POST, PUT, OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization');return send(204,null);
    }
    const route=url.pathname;
    const cfg=settings();
    const admin=route.startsWith('/api/admin/');
    if(admin && (adminKey.length<24 || !timingSafeEqual(digest(req.headers.authorization||''),digest('Bearer '+adminKey)))) return send(401,{error:'Enter the publishing token configured on the service.'});
    if(route==='/api/settings' && req.method==='GET') return send(200,cfg);
    if(route==='/api/traffic' && req.method==='GET') return cfg.tracking&&cfg.flags.traffic ? send(200,traffic()) : send(403,{error:'Public counts disabled'});
    if(route==='/api/admin/report' && req.method==='GET'){
      const daily=db.prepare('SELECT * FROM daily WHERE day>=? ORDER BY day DESC').all(dayOf(Date.now()-29*86400000));
      return send(200,{...traffic(),daily,history:db.prepare('SELECT * FROM history ORDER BY revision DESC LIMIT 20').all(),settings:cfg});
    }
    if((route==='/api/visit' && req.method==='POST') || (route==='/api/admin/settings' && req.method==='PUT')){
      let body='';for await(const chunk of req){body+=chunk;if(body.length>12000)return send(413,{error:'Payload too large'});}
      let input;try{input=JSON.parse(body);}catch{return send(400,{error:'Invalid JSON'});}
      if(route==='/api/visit'){
        if(!settings().tracking)return send(204,null);
        if(!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(input?.id||''))return send(400,{error:'Invalid visitor ID'});
        heartbeat(input.id);return send(204,null);
      }
      const current=settings();
      if(current.revision!==input?.revision)return send(409,{error:'Settings changed elsewhere. Reload published settings before editing.'});
      if(typeof input.tracking!=='boolean'||!input.flags||Object.keys(input.flags).length!==Object.keys(defaults).length||Object.keys(defaults).some(k=>typeof input.flags[k]!=='boolean'))return send(400,{error:'Incomplete settings'});
      const changes=Object.keys(defaults).filter(k=>current.flags[k]!==input.flags[k]).map(k=>catalog[k]+(input.flags[k]?' on':' off'));
      if(input.tracking!==current.tracking)changes.push('Visitor collection '+(input.tracking?'on':'off'));
      if(changes.length){
        db.exec('BEGIN IMMEDIATE');try{
          db.prepare('INSERT OR REPLACE INTO config VALUES (1,?,?)').run(current.revision+1,JSON.stringify({flags:input.flags,tracking:input.tracking}));
          db.prepare('INSERT INTO history VALUES (?,?,?)').run(current.revision+1,new Date().toISOString(),changes.join(', '));db.exec('COMMIT');
        }catch(e){db.exec('ROLLBACK');throw e;}
      }
      return send(200,settings());
    }
    return send(404,{error:'Unknown endpoint'});
  }catch{if(!res.headersSent)send(500,{error:'Service temporarily unavailable'});else res.end();}
}).listen(Number(process.env.PORT||8080));
