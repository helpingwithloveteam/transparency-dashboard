(() => {
  'use strict';
  const publicPanel = document.querySelector('#sub-page-giving');
  const adminPanel = document.querySelector('#adm-tab-publish');
  const nav = document.querySelector('#givingNav');
  const origin = (window.givingServiceOrigin || '').replace(/\/$/,'');
  // Static publishing is explicit on Pages. Other hosts can opt in via connection.js.
  const staticMode = !origin && (location.hostname.endsWith('.github.io') || window.givingStaticMode === true);
  let catalog={}, config, archive=[], filters={}, token='', draft, report, page=0, publicTraffic;
  let ledgerReady=false, busy=false;
  const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(n);
  const el=(tag,cls,content)=>{
    const n=document.createElement(tag); if(cls)n.className=cls;if(content!==undefined)n.textContent=String(content);return n;
  };
  function button(label,fn){const n=el('button','',label);n.type='button';n.onclick=fn;return n;}
  function section(title){const n=el('section','giving-section');if(title)n.append(el('h3','',title));return n;}
  function setup(panel,title,subtitle){
    const shell=el('div','giving-shell'),head=el('header','giving-head'),body=el('div','giving-body');
    head.append(el('h2','',title),el('p','',subtitle));shell.append(head,body);panel.replaceChildren(shell);return body;
  }
  function tile(label,value){const n=el('div','giving-tile',label);n.append(el('strong','',value));return n;}
  function table(headers,rows){
    const wrap=el('div','giving-scroll'),t=el('table'),thead=t.createTHead().insertRow(),body=t.createTBody();
    headers.forEach(h=>thead.append(el('th','',h)));rows.forEach(row=>{const tr=body.insertRow();row.forEach(v=>tr.append(el('td','',v)));});wrap.append(t);return wrap;
  }
  const note=msg=>el('p','giving-note',msg);
  function download(name,content,type){
    const a=el('a');const url=URL.createObjectURL(new Blob([content],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function csv(rows){return '\uFEFF'+rows.map(row=>row.map(value=>{
    let s=String(value);if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';
  }).join(',')).join('\r\n');}
  async function json(url,options={}){
    const res=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(10000),...options});
    if(res.status===204)return null;
    const data=await res.json().catch(()=>({error:'Shared service unavailable.'}));
    if(!res.ok||data.error)throw Error(data.error||'Shared service unavailable.');return data;
  }
  const api=(route,options)=>json(origin+'/api/'+route,options);
  const options=(method,data,auth=false)=>({method,headers:{'Content-Type':'application/json',...(auth?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(data)});
  function source(){
    const saved=localStorage.getItem('dynamicMasterLedger')!==null;
    const fallback=ledgerReady&&!saved&&!dynamicMasterLedger.length;
    return {rows:fallback?archive:dynamicMasterLedger,fallback};
  }
  const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  function monthIndex(s){const [m,y]=String(s).split('-');return Number(y)*12+months.indexOf(m);}
  const sum=rows=>rows.reduce((n,r)=>n+Number(r.amount),0);
  function grouped(rows,key){const m=new Map();for(const r of rows){const k=r[key]||'Unspecified';m.set(k,(m.get(k)||0)+Number(r.amount));}return [...m];}
  function bars(title,entries){
    const s=section(title),list=el('div','giving-bars'),top=Math.max(1,...entries.map(x=>x[1]));
    for(const [label,amount] of entries){const row=el('div'),meter=el('meter');meter.min=0;meter.max=top;meter.value=amount;meter.setAttribute('aria-label',label);row.append(el('span','',label),meter,el('b','',money(amount)));list.append(row);}
    s.append(entries.length?list:note('No contributions in this selection.'));return s;
  }
  let output;
  function renderPublic(){
    if(!config)return;
    const f=config.flags;
    document.body.classList.toggle('giving-motion',f.motion);
    nav.hidden=!Object.keys(catalog).some(k=>k!=='motion'&&f[k]&&(k!=='traffic'||(config.tracking&&!staticMode)));
    if(nav.hidden&&publicPanel.classList.contains('active'))document.querySelector('.navigation-tabs-container .nav-tab-btn').click();
    const data=source();
    const body=setup(publicPanel,'Giving insights',data.fallback?'Historical snapshot from the supplied donation archive.':ledgerReady?'Explore the contributions loaded in this dashboard.':'Loading contribution records…');
    const fieldset=section('Explore contributions'),grid=el('div','giving-grid');fieldset.append(grid);
    for(const key of ['period','purpose','mode','donor','minimum','maximum','sort']){
      if(!f[key]){delete filters[key];continue;}
      const label=el('label','giving-field',catalog[key]);let control;
      if(['donor','minimum','maximum'].includes(key)){
        control=el('input');control.type=key==='donor'?'search':'number';if(key!=='donor'){control.min=0;control.step='any';}
      }else{
        control=el('select');const prop=key==='period'?'month':key;
        const items=key==='sort'?['Largest first','Smallest first','Reporting month, newest first']:[...new Set(data.rows.map(r=>r[prop]).filter(Boolean))].sort(key==='period'?(a,b)=>monthIndex(b)-monthIndex(a):undefined);
        control.add(new Option(key==='sort'?'Ledger order':'All',''));items.forEach(x=>control.add(new Option(x,x)));
        if(!items.includes(filters[key]))delete filters[key];
      }
      control.value=filters[key]||'';control.oninput=()=>{filters[key]=control.value;page=0;renderResults();};
      label.append(control);grid.append(label);
    }
    if(grid.childElementCount)body.append(fieldset);
    output=el('div','giving-body');output.style.padding='0';body.append(output);renderResults();
  }
  function renderResults(){
    if(!output||!config)return;
    const f=config.flags,q=filters,rows=source().rows.filter(r=>
      (!q.period||r.month===q.period)&&(!q.mode||r.mode===q.mode)&&(!q.purpose||r.purpose===q.purpose)&&
      (!q.donor||String(r.id).toLowerCase().includes(q.donor.toLowerCase().trim()))&&(!q.minimum||Number(r.amount)>=Number(q.minimum))&&(!q.maximum||Number(r.amount)<=Number(q.maximum)));
    if(q.sort)rows.sort((a,b)=>q.sort==='Largest first'?b.amount-a.amount:q.sort==='Smallest first'?a.amount-b.amount:monthIndex(b.month)-monthIndex(a.month));
    const amounts=rows.map(r=>Number(r.amount)).sort((a,b)=>a-b),total=sum(rows),ids=new Map();
    rows.forEach(r=>ids.set(r.id,(ids.get(r.id)||0)+1));
    const n=rows.length,median=n?(amounts[Math.floor((n-1)/2)]+amounts[Math.floor(n/2)])/2:0;
    const values={total:money(total),count:n,contributors:ids.size,average:n?money(total/n):'—',median:n?money(median):'—',largest:n?money(amounts[n-1]):'—',repeat:[...ids.values()].filter(v=>v>1).length};
    const cards=el('div','giving-grid');for(const [k,v] of Object.entries(values))if(f[k])cards.append(tile(catalog[k],v));
    output.replaceChildren();if(cards.childElementCount)output.append(cards);
    const monthly=grouped(rows,'month').sort((a,b)=>monthIndex(a[0])-monthIndex(b[0]));
    if(f.months)output.append(bars(catalog.months,monthly));
    for(const [key,prop] of [['purposes','purpose'],['methods','mode']])if(f[key])output.append(bars(catalog[key],grouped(rows,prop).sort((a,b)=>b[1]-a[1])));
    if(f.compare){
      const box=section(catalog.compare);const [before,after]=monthly.slice(-2);
      box.append(note(after?`${after[0]} vs ${before[0]} · ${money(after[1]-before[1])} change`:'Select at least two reporting months with contributions.'));output.append(box);
    }
    const headers=['Reporting month','Donor ID','Purpose','Method','Amount (INR)'];
    const cells=r=>[r.month,r.id,r.purpose||'Unspecified',r.mode||'Unspecified',r.amount];
    if(f.records){
      const box=section(catalog.records);page=Math.min(page,Math.max(0,Math.ceil(n/25)-1));
      box.append(n?table(headers,rows.slice(page*25,page*25+25).map(cells)):note('No contributions match these filters.'));
      if(n>25){const actions=el('div','giving-actions');const prev=button('Previous',()=>{page--;renderResults();}),next=button('Next',()=>{page++;renderResults();});prev.disabled=!page;next.disabled=(page+1)*25>=n;actions.append(prev,note('Page '+(page+1)+' of '+Math.ceil(n/25)),next);box.append(actions);}
      output.append(box);
    }
    const actions=el('div','giving-actions');
    if(f.csv)actions.append(button('Download selected contributions',()=>download('giving-contributions.csv',csv([headers,...rows.map(cells)]),'text/csv')));
    if(f.summary)actions.append(button('Copy giving summary',async()=>{
      const message=['Giving with Love',source().fallback?'Historical snapshot':'Giving insights',...Object.entries(q).filter(([,v])=>v).map(([k,v])=>catalog[k]+': '+v),...Object.keys(values).filter(k=>f[k]).map(k=>catalog[k]+': '+values[k])].join('\n');
      try{await navigator.clipboard.writeText(message);actions.append(note('Summary copied.'));}catch{window.prompt('Copy this summary',message);}
    }));
    if(actions.childElementCount)output.append(actions);
    if(f.traffic&&config.tracking&&!staticMode){
      const s=section('Website visitors');s.id='givingTraffic';output.append(s);drawTraffic();
    }
  }
  function drawTraffic(){
    const box=document.querySelector('#givingTraffic');if(!box)return;
    box.replaceChildren(el('h3','','Website visitors'));
    if(!publicTraffic){box.append(note('Visitor counts are currently unavailable.'));return;}
    const grid=el('div','giving-grid');grid.append(tile('Active browsers · last 2 min',publicTraffic.online),tile('Browsers since tracking began',publicTraffic.visitors),tile('Visits since tracking began',publicTraffic.visits));box.append(grid);
  }
  function apply(cfg){
    if(!cfg.flags||Object.keys(catalog).some(k=>typeof cfg.flags[k]!=='boolean'))throw Error('Published settings unavailable.');
    const changed=JSON.stringify(config)!==JSON.stringify(cfg);
    config=cfg;if(changed){if(!cfg.flags.traffic||!cfg.tracking)publicTraffic=null;renderPublic();}
  }
  let visitor;
  function visitorID(){
    if(!visitor){try{visitor=localStorage.getItem('givingVisitor');if(!visitor){visitor=crypto.randomUUID();localStorage.setItem('givingVisitor',visitor);}}catch{visitor=crypto.randomUUID();}}
    return visitor;
  }
  async function tick(){
    if(busy||document.hidden)return;busy=true;
    try{
      apply(staticMode?await json('insights/published.json'):await api('settings'));
      if(!staticMode&&config.tracking){
        await api('visit',options('POST',{id:visitorID()}));
        if(config.flags.traffic){publicTraffic=await api('traffic');drawTraffic();}
      }
    }catch{
      if(!staticMode){publicTraffic=null;drawTraffic();}
    }finally{busy=false;}
    if(token&&isAdminAuthenticated&&adminPanel.classList.contains('active'))await refreshReport(false);
  }
  let message, reportBox, draftBox, adminRequest=0, range=7, findText='', showOnly='All options';
  function adminMessage(text){if(message)message.textContent=text;}
  function renderAdmin(){
    const body=setup(adminPanel,'Publishing & traffic','Manage the tools visitors see and review website activity.');
    message=note('');message.setAttribute('role','status');body.append(message);
    const auth=section(staticMode?'Static publishing':'Shared publishing service');
    if(staticMode){
      auth.append(note('Download the published settings and replace insights/published.json in your site to apply them. Connect the shared service to enable live traffic and one-click publishing.'));
      body.append(auth);if(config){draft??=structuredClone(config);buildWorkspace(body);}return;
    }
    if(!token){
      const form=el('form','giving-actions'),label=el('label','giving-field','Publishing token'),input=el('input');input.type='password';input.autocomplete='off';input.required=true;label.append(input);
      const submit=el('button','','Unlock publishing');submit.type='submit';form.append(label,submit);
      form.onsubmit=async e=>{e.preventDefault();if(!isAdminAuthenticated)return;token=input.value;submit.disabled=true;
        try{await refreshReport(true);if(!isAdminAuthenticated)return;renderAdmin();}catch(err){token='';adminMessage(err.message);}finally{submit.disabled=false;}
      };auth.append(form);body.append(auth);return;
    }
    auth.append(button('Lock publishing',()=>{lock();renderAdmin();}));body.append(auth);buildWorkspace(body);
  }
  function buildWorkspace(body){
    const bar=el('div','giving-actions');
    const action=(name,fn)=>bar.append(button(name,async()=>{try{await fn();}catch(e){adminMessage(e.message);}}));
    action(staticMode?'Download published settings':'Publish changes',async()=>{
      if(staticMode){download('published.json',JSON.stringify(draft,null,2),'application/json');adminMessage('Publish the downloaded file in the insights directory.');return;}
      const saved=await api('admin/settings',options('PUT',draft,true));apply(saved);draft=structuredClone(saved);await refreshReport(false);drawDraft();adminMessage('Published revision '+saved.revision+'.');
    });
    action('Reload published settings',async()=>{if(staticMode){apply(await json('insights/published.json'));draft=structuredClone(config);}else await refreshReport(true);drawDraft();adminMessage('Loaded the published settings.');});
    action('Enable all viewer options',()=>{Object.keys(catalog).forEach(k=>draft.flags[k]=true);drawDraft();});
    action('Disable all viewer options',()=>{Object.keys(catalog).forEach(k=>draft.flags[k]=false);drawDraft();});
    action('Export settings backup',()=>download('giving-settings-backup.json',JSON.stringify(draft,null,2),'application/json'));
    const label=el('label','giving-field','Restore settings to draft'),file=el('input');file.type='file';file.accept='.json';
    file.onchange=async()=>{try{const v=JSON.parse(await file.files[0].text());if(typeof v.tracking!=='boolean'||Object.keys(catalog).some(k=>typeof v.flags?.[k]!=='boolean'))throw Error('Invalid settings backup.');
      draft.flags=Object.fromEntries(Object.keys(catalog).map(k=>[k,v.flags[k]]));draft.tracking=v.tracking;drawDraft();adminMessage('Backup loaded as a draft.');
    }catch(e){adminMessage(e.message);}file.value='';};label.append(file);
    body.append(bar,label);draftBox=section('Viewer options');body.append(draftBox);drawDraft();
    if(!staticMode){reportBox=section('Traffic overview');body.append(reportBox);drawReport();}
  }
  function drawDraft(){
    if(!draftBox||!draft)return;
    draftBox.replaceChildren(el('h3','','Viewer options'));
    const count=note(''),search=el('input'),label=el('label','giving-field','Find an option'),status=el('select'),statusLabel=el('label','giving-field','Show');
    ['All options','Enabled only','Disabled only','Changed only'].forEach(v=>status.add(new Option(v,v)));status.value=showOnly;statusLabel.append(status);
    const grid=el('div','giving-grid'),controls=el('div','giving-actions');search.type='search';search.value=findText;label.append(search);controls.append(label,statusLabel);
    function list(){
      grid.replaceChildren();let enabled=0,changed=0;
      for(const [key,title] of Object.entries(catalog)){
        const on=draft.flags[key],modified=on!==config.flags[key];enabled+=Number(on);changed+=Number(modified);
        if(!title.toLowerCase().includes(findText.toLowerCase())||(showOnly==='Enabled only'&&!on)||(showOnly==='Disabled only'&&on)||(showOnly==='Changed only'&&!modified))continue;
        const l=el('label','giving-check'),check=el('input');check.type='checkbox';check.checked=on;check.onchange=()=>{draft.flags[key]=check.checked;list();};l.append(check,document.createTextNode(title));grid.append(l);
      }
      count.textContent=enabled+' of '+Object.keys(catalog).length+' enabled · '+(changed+Number(draft.tracking!==config.tracking))+' unpublished changes';
    }
    search.oninput=()=>{findText=search.value;list();};status.onchange=()=>{showOnly=status.value;list();};list();
    draftBox.append(controls,count,grid);
    if(!staticMode){const l=el('label','giving-check'),check=el('input');check.type='checkbox';check.checked=draft.tracking;check.onchange=()=>{draft.tracking=check.checked;list();};l.append(check,document.createTextNode('Collect anonymous website visits'));draftBox.append(document.createElement('hr'),l);}
  }
  async function refreshReport(reload){
    if(!token||!isAdminAuthenticated)return;
    const request=++adminRequest;
    try{
      const result=await api('admin/report',{headers:{Authorization:'Bearer '+token}});
      if(request!==adminRequest||!token||!isAdminAuthenticated)return;
      report=result;if(reload||!draft){apply(report.settings);draft=structuredClone(config);}
      if(reportBox)drawReport();
    }catch(e){if(reload)throw e;adminMessage('Traffic refresh failed. Last successful figures are shown.');}
  }
  const dayKey=date=>new Date(date+19800000).toISOString().slice(0,10);
  function drawReport(){
    if(!reportBox||!report)return;
    const s=reportBox;s.replaceChildren(el('h3','','Traffic overview'));
    const now=Date.now(),byDay=new Map(report.daily.map(r=>[r.day,r])),days=Array.from({length:range},(_,i)=>{const day=dayKey(now-i*86400000);return byDay.get(day)||{day,visits:0,firsts:0};});
    const cards=el('div','giving-grid');
    const total=days.reduce((v,r)=>v+r.visits,0),firsts=days.reduce((v,r)=>v+r.firsts,0);
    const peak=days.reduce((a,b)=>a.visits>=b.visits?a:b);
    for(const [label,value] of [
      ['Active browsers · last 2 min',report.online],['Browsers since tracking began',report.visitors],['Visits since tracking began',report.visits],
      ['Visits today · IST',days[0].visits],['First-time browsers today',days[0].firsts],['Visits in period',total],['New browsers in period',firsts],
      ['Returning visits in period',total-firsts],['Daily average in period',(total/range).toFixed(1)],['Busiest day in period',peak.visits?peak.day+' · '+peak.visits:'—']])cards.append(tile(label,value));
    const actions=el('div','giving-actions'),label=el('label','giving-field','Reporting period'),select=el('select');[7,14,30].forEach(n=>select.add(new Option(n+' days',n)));select.value=range;
    select.onchange=()=>{range=Number(select.value);drawReport();};label.append(select);
    actions.append(label,button('Refresh traffic',()=>refreshReport(false)),button('Download traffic CSV',()=>download('giving-traffic.csv',csv([['Date (IST)','Visits','New browsers','Returning visits'],...days.map(r=>[r.day,r.visits,r.firsts,r.visits-r.firsts])]),'text/csv')));
    s.append(actions,cards,note('Each browser has an anonymous ID. After 30 minutes of inactivity its next visit starts a new session. Days before collection began show zero recorded visits.'),table(['Date (IST)','Visits','New browsers','Returning visits'],days.map(r=>[r.day,r.visits,r.firsts,r.visits-r.firsts])));
    s.append(el('h3','','Publication history'));
    s.append(report.history.length?table(['Revision','Published (IST)','Changes'],report.history.map(r=>[r.revision,new Date(r.at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}),r.changes])):note('No changes have been published yet.'));
  }
  function lock(){token='';draft=null;report=null;reportBox=null;draftBox=null;adminRequest++;}
  new MutationObserver(()=>{if(!isAdminAuthenticated){lock();renderAdmin();}}).observe(document.querySelector('#adminWorkspace'),{attributes:true,attributeFilter:['class']});
  new MutationObserver(()=>{if(publicPanel.classList.contains('active'))renderPublic();}).observe(publicPanel,{attributes:true,attributeFilter:['class']});
  window.addEventListener('giving-ledger-ready',()=>{ledgerReady=true;renderPublic();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});
  async function init(){
    try{
      catalog=await json('insights/features.json');archive=await json('insights/archive.json');await tick();renderAdmin();
      setInterval(tick,30000);
    }catch{adminPanel.replaceChildren(note('The insights files could not be loaded. Check that the insights directory is published.'));}
  }
  init();
})();
