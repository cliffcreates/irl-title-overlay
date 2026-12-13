/* IRL Title Overlay V1.5.0 (Jost) */
(() => {
"use strict";
if (window.IRLTitleEngine) return;
const defaults = {
  "widgetName": "IRL Title Overlay V1.5.0 (Jost)",
  "mainShow": true,
  "mainTitle": "Main Title",
  "mainColor": "#ffffff",
  "mainShadowColor": "#000000",
  "mainSize": 134,
  "mainShadowX": 12,
  "mainShadowY": 0,
  "subShow": true,
  "subColor": "#ffffff",
  "subShadowColor": "#000000",
  "subSize": 53,
  "subShadowX": 6,
  "subShadowY": 0,
  "location": "Auckland",
  "showDate": true,
  "zoneMode": "auto",
  "manualZone": "Pacific/Auckland",
  "dateFormat": "MMMM d, yyyy",
  "dateLocale": "en-NZ",
  "separator": " | ",
  "seasonShow": false,
  "seasonUrl": "",
  "seasonWidth": 400,
  "seasonHeight": 250,
  "seasonScale": 100,
  "seasonGap": 25,
  "seasonX": 0,
  "seasonRotation": 0,
  "seasonOpacity": 100,
  "seasonLayer": "front",
  "seasonAspect": true,
  "liveShow": true,
  "liveText": "LIVE",
  "liveColor": "#ffffff",
  "liveBg": "#dc2e2e",
  "liveSize": 104,
  "livePadX": 32,
  "livePadY": 34,
  "liveRadius": 0,
  "liveTop": 48,
  "uppercase": true,
  "bottomMargin": 128,
  "titleGap": 34,
  "debug": false,
  "testBackground": false,
  "testBackgroundColor": "#303030",
  "fontUrl": "https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,900;1,900&display=swap",
  "fontFamily": "Jost",
  "liveFontFamily": "Jost",
  "fontWeight": 900,
  "liveFontWeight": 900,
  "sceneProfile": "starting",
  "startingSubtitleMode": "location-date",
  "startingSubtitle": "",
  "startingAlign": "bottom",
  "startingOffset": 4,
  "endingMainTitle": "UNTIL NEXT TIME",
  "endingSubtitleMode": "custom",
  "endingSubtitle": "THANKS FOR WATCHING",
  "endingAlign": "center",
  "endingOffset": 0,
  "endingMargin": 128,
  "endingMainShow": true,
  "endingSubShow": true,
  "endingLiveShow": false,
  "endingSeasonShow": false,
  "brbMainTitle": "BE RIGHT BACK",
  "brbSubtitleMode": "custom",
  "brbSubtitle": "CONNECTION LOST",
  "brbAlign": "center",
  "brbOffset": 175,
  "brbMargin": 180,
  "brbMainShow": true,
  "brbSubShow": true,
  "brbLiveShow": false,
  "brbSeasonShow": false
};
const $ = id => document.getElementById(id);
let cfg = {...defaults}, timer, revision = 0, imageSize = null, zoneStatus = '', fontStatus = 'fallback', fontLink, fontPromise, fontHref;
const cities = {
  auckland:'Pacific/Auckland', wellington:'Pacific/Auckland', christchurch:'Pacific/Auckland', queenstown:'Pacific/Auckland', dunedin:'Pacific/Auckland', hamilton:'Pacific/Auckland', tauranga:'Pacific/Auckland', 'new zealand':'Pacific/Auckland',
  seoul:'Asia/Seoul', busan:'Asia/Seoul', incheon:'Asia/Seoul', jeju:'Asia/Seoul', 'south korea':'Asia/Seoul', tokyo:'Asia/Tokyo', osaka:'Asia/Tokyo', kyoto:'Asia/Tokyo', sapporo:'Asia/Tokyo', japan:'Asia/Tokyo', sydney:'Australia/Sydney', melbourne:'Australia/Melbourne', brisbane:'Australia/Brisbane', perth:'Australia/Perth', adelaide:'Australia/Adelaide', singapore:'Asia/Singapore', 'hong kong':'Asia/Hong_Kong', taipei:'Asia/Taipei', bangkok:'Asia/Bangkok', london:'Europe/London', paris:'Europe/Paris', 'new york':'America/New_York', 'los angeles':'America/Los_Angeles', vancouver:'America/Vancouver', toronto:'America/Toronto'
};
const str = k => String(cfg[k] ?? defaults[k] ?? '');
const num = k => { const x = Number(cfg[k]); return Number.isFinite(x) && cfg[k] !== '' && cfg[k] != null ? x : defaults[k]; };
const yes = k => cfg[k] === true || cfg[k] === 'true' || cfg[k] === 1 || cfg[k] === '1' || cfg[k] === 'on';
const upper = s => yes('uppercase') ? s.toUpperCase() : s;
const attr = (el, o) => Object.entries(o).forEach(([k,v]) => el.setAttribute(k,String(v)));
const move = (el,x,y) => attr(el,{transform:`translate(${x} ${y})`});
const show = (el,b) => attr(el,{display:b?'inline':'none'});
const box = el => el.getBBox();
const measure = document.createElement('canvas').getContext('2d');
// Inline spacing markers: [8], [-5], [2.5].
const spacingPattern = /\[([+-]?(?:\d+(?:\.\d+)?|\.\d+))\]/g;
function renderText(el, text) {
  el.textContent = '';
  const parts = text.split(spacingPattern);
  if (parts.length === 1) { el.textContent = text; return; }
  let dx = 0;
  for (let i = 0; i < parts.length; i++) {
    if (i % 2) {
      dx += Math.max(-1920, Math.min(1920, Number(parts[i])));
      continue;
    }
    if (!parts[i]) continue;
    const span = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
    span.textContent = parts[i];
    if (dx) span.setAttribute('dx', String(dx));
    el.appendChild(span);
    dx = 0;
  }
}
function ink(el) {
  const s = getComputedStyle(el);
  if (!measure) return box(el);
  measure.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
  measure.textAlign = 'left';
  measure.textBaseline = 'alphabetic';
  const spans = el.querySelectorAll('tspan');
  const runs = spans.length ? Array.from(spans) : [el];
  let bounds = null;
  for (const run of runs) {
    if (!run.textContent.trim()) continue;
    const m = measure.measureText(run.textContent);
    const a = m.actualBoundingBoxAscent, b = m.actualBoundingBoxDescent;
    const l = m.actualBoundingBoxLeft, r = m.actualBoundingBoxRight;
    if (![a,b,l,r].every(Number.isFinite)) return box(el);
    if (a+b<=0 || l+r<=0) continue;
    let pos;
    try { pos = run.getStartPositionOfChar(0); }
    catch (_) { return box(el); }
    const rect = {x:pos.x-l,y:pos.y-a,width:l+r,height:a+b};
    bounds = bounds ? union(bounds,rect) : rect;
  }
  return bounds || box(el);
}
function union(a,b) {
  const x=Math.min(a.x,b.x),y=Math.min(a.y,b.y);
  return {x,y,width:Math.max(a.x+a.width,b.x+b.width)-x,height:Math.max(a.y+a.height,b.y+b.height)-y};
}
function locale() { try { return Intl.getCanonicalLocales(str('dateLocale'))[0] || 'en-NZ'; } catch (_) { return 'en-NZ'; } }
function timezone() {
  let z;
  if(str('zoneMode')==='manual') z=str('manualZone').trim();
  else if(str('zoneMode')==='auto') {
    const key=str('location').replace(spacingPattern,' ').replace(/\s+/g,' ').trim().toLowerCase();
    const joined=str('location').replace(spacingPattern,'').trim().toLowerCase();
    z=cities[key] || cities[key.split(',')[0].trim()] || cities[joined] || cities[joined.split(',')[0].trim()];
  }
  if(z) { try { new Intl.DateTimeFormat('en',{timeZone:z}); zoneStatus=z; return z; } catch (_) {} }
  zoneStatus=(Intl.DateTimeFormat().resolvedOptions().timeZone || 'device') + (str('zoneMode')==='device'?'':' (fallback)');
  return undefined;
}
function formattedDate(date, pattern, zone, lang) {
  const part = (key,style) => new Intl.DateTimeFormat(lang,{timeZone:zone,[key]:style}).format(date);
  const numeric = (key,style) => new Intl.DateTimeFormat('en',{timeZone:zone,calendar:'gregory',numberingSystem:'latn',[key]:style}).format(date);
  const map={yyyy:()=>numeric('year','numeric'), yy:()=>numeric('year','2-digit'), MMMM:()=>part('month','long'), MMM:()=>part('month','short'), MM:()=>numeric('month','2-digit'), M:()=>numeric('month','numeric'), dd:()=>numeric('day','2-digit'), d:()=>numeric('day','numeric'), EEEE:()=>part('weekday','long'), EEE:()=>part('weekday','short')};
  return pattern.replace(/'([^']*)'|yyyy|yy|MMMM|MMM|MM|M|dd|d|EEEE|EEE/g,(token,literal)=>literal!==undefined?literal:map[token]());
}
function styleText(el,size,color,live=false,italic=false) {
  attr(el,{'font-size':size,fill:color,x:0,y:0});
  el.style.fontFamily=`${str(live?'liveFontFamily':'fontFamily')}, "Arial Black", Arial, sans-serif`;
  el.style.fontWeight=String(num(live?'liveFontWeight':'fontWeight'));
  el.style.fontStyle=(live||italic)?'italic':'normal';
}
function row(prefix,text) {
  const group=$(prefix+'Row'), fg=$(prefix+'Text'), bg=$(prefix+'Shadow');
  const visible=yes(prefix+'Show') && !!text.replace(spacingPattern,'').trim();
  show(group,visible); if(!visible) return null;
  renderText(fg,text); renderText(bg,text);
  styleText(fg,num(prefix+'Size'),str(prefix+'Color'),false,prefix==='sub');
  styleText(bg,num(prefix+'Size'),str(prefix+'ShadowColor'),false,prefix==='sub');
  attr(bg,{x:num(prefix+'ShadowX'),y:num(prefix+'ShadowY')});
  // Bounding box includes both copies; centre their union, not just foreground.
  return {group,b:union(validInk(fg),validInk(bg))};
}
// Resolve only known profile values. Never display or log overlay URLs.
let activeScene = 'starting', sceneSource = 'field';
const profileMap = {mainTitle:'MainTitle',mainShow:'MainShow',subShow:'SubShow',liveShow:'LiveShow',seasonShow:'SeasonShow',bottomMargin:'Margin'};
function effective(fields) {
  const v = {...defaults,...fields};
  const scene = ['starting','ending','brb'].includes(v.sceneProfile) ? v.sceneProfile : 'starting';
  v.sceneProfile = scene;
  if(scene!=='starting') for(const [k,suffix] of Object.entries(profileMap)) v[k]=v[scene+suffix];
  return v;
}
function selectProfile() {
  cfg=effective(cfg);
  activeScene=cfg.sceneProfile;
  sceneSource=role==='master'?'master preview':'shared store';
}
function signature(fields) {
  const v=effective(fields), scene=v.sceneProfile;
  const keys=Object.keys(defaults).filter(k=>! /^(starting|ending|brb)/.test(k) && k!=='widgetName');
  // Compare resolved scene content, not the other profiles.
  return JSON.stringify(keys.map(k=>v[k]).concat(
    ['SubtitleMode','Subtitle','Align','Offset'].map(s=>v[scene+s])));
}
function subtitleText(date) {
  const loc = str('location').trim();
  switch (str(activeScene+'SubtitleMode')) {
    case 'none': return '';
    case 'custom': return str(activeScene+'Subtitle').trim();
    case 'location': return loc;
    case 'date': return date;
    default: return [loc, yes('showDate') ? date : ''].filter(Boolean).join(str('separator'));
  }
}

function layout() {
  if(!$('titleCanvas')) return;
  const zone=timezone();
  const date=formattedDate(new Date(),str('dateFormat')||defaults.dateFormat,zone,locale());
  const subtitle=subtitleText(date);
  renderedSubtitle=yes('subShow')?upper(subtitle):'';
  setDiagnostic();
  const rows=[row('main',upper(str('mainTitle').trim())),row('sub',upper(subtitle))].filter(Boolean);
  const height = rows.reduce((sum,r)=>sum+r.b.height,0) + Math.max(0,rows.length-1)*num('titleGap');
  const alignment = str(activeScene+'Align'), offset = num(activeScene+'Offset'), margin = num('bottomMargin');
  const anchorBottom = (alignment==='center' ? 540+height/2 : alignment==='top' ? margin+height : 1080-margin) + offset;
  let bottom=anchorBottom, top=bottom, left=960,right=960;
  for(let i=rows.length-1;i>=0;i--) {
    const {group,b}=rows[i]; const x=960-b.x-b.width/2, y=bottom-b.y-b.height;
    move(group,x,y); top=bottom-b.height; left=Math.min(left,960-b.width/2); right=Math.max(right,960+b.width/2); bottom=top-num('titleGap');
  }
  attr($('titleBounds'),{x:left,y:top,width:right-left,height:Math.max(0,anchorBottom-top)});
  const badge=$('badge'), txt=$('badgeText'), live=upper(str('liveText').trim());
  const liveVisible=yes('liveShow')&&!!live.replace(spacingPattern,'').trim();
  show(badge,liveVisible);
  if(liveVisible) {
    renderText(txt,live); styleText(txt,num('liveSize'),str('liveColor'),true);
    const b=validInk(txt), px=num('livePadX'),py=num('livePadY'),w=b.width+2*px,h=b.height+2*py;
    attr($('badgeBg'),{x:960-w/2,y:num('liveTop'),width:w,height:h,rx:num('liveRadius'),fill:str('liveBg')});
    attr(txt,{x:960-b.width/2-b.x,y:num('liveTop')+py-b.y});
  }
  const img=$('seasonImage');
  show(img,yes('seasonShow')&&!!imageSize&&rows.length>0);
  if(yes('seasonShow')&&imageSize&&rows.length>0) {
    const factor=num('seasonScale')/100, mw=num('seasonWidth'),mh=num('seasonHeight');
    const fit=Math.min(mw/imageSize.w,mh/imageSize.h);
    const w=(yes('seasonAspect')?imageSize.w*fit:mw)*factor, h=(yes('seasonAspect')?imageSize.h*fit:mh)*factor;
    const x=960+num('seasonX'), y=top-num('seasonGap')-h/2;
    $(str('seasonLayer')==='behind'?'seasonBack':'seasonFront').appendChild(img);
    attr(img,{x:-w/2,y:-h/2,width:w,height:h,opacity:num('seasonOpacity')/100,preserveAspectRatio:yes('seasonAspect')?'xMidYMid meet':'none',transform:`translate(${x} ${y}) rotate(${num('seasonRotation')})`});
  }
  show($('guides'),yes('debug'));
  $('debugText').textContent=`V1.5.0 | 1920×1080 | Scene: ${activeScene} (${sceneSource}) | ${alignment} ${offset}px | ${zoneStatus} | Font: ${fontStatus}${left<96||right>1824||top<54||anchorBottom>1026?' | TITLE OUTSIDE SAFE AREA':''}`;
}
// V1.4: keep the entire canvas hidden until assets and layout are ready.
const FADE_OUT_MS = 100;
const ASSET_TIMEOUT_MS = 8000;
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
function bounded(promise, label) {
  let timeout;
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timeout = setTimeout(() => reject(new Error(label + ' timed out')), ASSET_TIMEOUT_MS);
    })
  ]).finally(() => clearTimeout(timeout));
}
function imageUrl() {
  const v=cfg.seasonUrl;
  return typeof v==='string'?v:Array.isArray(v)?String(v[0]||''):v&&typeof v.url==='string'?v.url:'';
}
async function loadImage(id) {
  imageSize=null;
  const img=$('seasonImage');
  img.removeAttribute('href');
  img.removeAttributeNS('http://www.w3.org/1999/xlink','href');
  const url=imageUrl();
  if(!yes('seasonShow')||!url) return;
  try {
    const probe=new Image();
    await bounded(new Promise((resolve,reject)=>{
      probe.onload=resolve;
      probe.onerror=()=>reject(new Error('Seasonal image failed'));
      probe.src=url;
    }), 'Seasonal image');
    if(id!==revision)return;
    if(!probe.naturalWidth||!probe.naturalHeight)return;
    imageSize={w:probe.naturalWidth,h:probe.naturalHeight};
    img.setAttribute('href',url);
    img.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',url);
  } catch(error) {
    if(id===revision) console.warn('IRL Title: seasonal image omitted.',error);
  }
}
async function loadFonts(id) {
  const url=str('fontUrl').trim();
  fontStatus=url?'loading':'fallback / local';
  if(fontLink && fontHref!==url){fontLink.remove();fontLink=null;fontPromise=null;}
  if(!url)return true; // Explicitly configured local/fallback mode.
  try {
    if(!document.fonts)throw new Error('Font Loading API unavailable');
    const parsed=new URL(url);
    if(parsed.protocol!=='https:')throw new Error('HTTPS required');
    if(!fontPromise){
      const link=document.createElement('link');
      link.rel='stylesheet';link.href=parsed.href; fontLink=link;fontHref=url;
      fontPromise=bounded(new Promise((resolve,reject)=>{
        link.onload=resolve;
        link.onerror=()=>reject(new Error('Font stylesheet failed'));
        document.head.appendChild(link);
      }), 'Font stylesheet');
    }
    await fontPromise;
    if(id!==revision)return false;
    const zone=timezone();
    const date=formattedDate(new Date(),str('dateFormat')||defaults.dateFormat,zone,locale());
    const sample=s=>'A'+upper(s).replace(spacingPattern,'');
    const [a,b,c]=await bounded(Promise.all([
      document.fonts.load(`${num('fontWeight')} ${num('mainSize')}px "${str('fontFamily')}"`,sample(str('mainTitle'))),
      document.fonts.load(`italic ${num('liveFontWeight')} ${num('liveSize')}px "${str('liveFontFamily')}"`,sample(str('liveText'))),
      document.fonts.load(`italic ${num('fontWeight')} ${num('subSize')}px "${str('fontFamily')}"`,sample(subtitleText(date)))
    ]), 'Web fonts');
    if(id!==revision)return false;
    if(!a.length||!b.length||!c.length)throw new Error('Check font family / weight');
    fontStatus='web faces loaded';
    return true;
  } catch(error) {
    if(id===revision){
      fontStatus='web font failed / hidden';
      if(fontLink)fontLink.remove();
      fontLink=null;fontPromise=null;fontHref=null;
      console.warn('IRL Title: keeping overlay hidden to avoid fallback font flash.',error);
    }
    return false;
  }
}
// V1.5.0: hidden layout validation and visibility recovery.
let rawFields=null, desired=null, rendering=false, retryTimer;
let stableStamp=null, renderedSubtitle='', requestedSignature='';
function setDiagnostic() {
  const canvas=$('titleCanvas');
  let bg=$('testBackground');
  if(!bg) {
    bg=document.createElementNS('http://www.w3.org/2000/svg','rect');
    attr(bg,{id:'testBackground',x:0,y:0,width:1920,height:1080,'pointer-events':'none'});
    canvas.insertBefore(bg,canvas.firstChild);
  }
  const c=str('testBackgroundColor');
  attr(bg,{fill:typeof CSS!=='undefined'&&CSS.supports('color',c)?c:(/^#[0-9a-f]{6}$/i.test(c)?c:'#303030')});
  show(bg,yes('testBackground'));
}
function visibleSubtitle() {
  if(!yes('subShow'))return '';
  const date=formattedDate(new Date(),str('dateFormat')||defaults.dateFormat,timezone(),locale());
  return upper(subtitleText(date));
}
function validInk(el) {
  const raw=box(el), b=ink(el);
  for(const r of [raw,b]) {
    if(![r.x,r.y,r.width,r.height].every(Number.isFinite)||r.width<=0||r.height<=0)
      throw Error('Invalid text measurement: '+el.id);
  }
  return b;
}
function geometryStamp() {
  const rect=$('titleCanvas').getBoundingClientRect();
  if(rect.width<=0||rect.height<=0)throw Error('Canvas has no layout size');
  const values=[], rows=[];
  for(const prefix of ['main','sub']) {
    const g=$(prefix+'Row');
    if(g.getAttribute('display')==='none')continue;
    const b=union(validInk($(prefix+'Text')),validInk($(prefix+'Shadow')));
    const t=g.transform.baseVal.getItem(0).matrix;
    if(![t.e,t.f].every(Number.isFinite)||Math.abs(t.e+b.x+b.width/2-960)>1)
      throw Error('Invalid title alignment');
    rows.push({b,t});
    values.push(b.x,b.y,b.width,b.height,t.e,t.f);
  }
  const height=rows.reduce((sum,r)=>sum+r.b.height,0)+Math.max(0,rows.length-1)*num('titleGap');
  const align=str(activeScene+'Align'), margin=num('bottomMargin');
  let bottom=(align==='center'?540+height/2:align==='top'?margin+height:1080-margin)+num(activeScene+'Offset');
  for(let i=rows.length-1;i>=0;i--){
    const {b,t}=rows[i];
    if(Math.abs(t.f+b.y+b.height-bottom)>1)throw Error('Invalid vertical alignment');
    bottom-=b.height+num('titleGap');
  }
  if($('badge').getAttribute('display')!=='none') {
    const b=validInk($('badgeText'));
    if(Math.abs(b.x+b.width/2-960)>1||Math.abs(b.y-num('liveTop')-num('livePadY'))>1)throw Error('Invalid LIVE alignment');
    values.push(b.x,b.y,b.width,b.height);
  }
  const img=$('seasonImage');
  if(img.getAttribute('display')!=='none') {
    const b=box(img);
    if(![b.x,b.y,b.width,b.height].every(Number.isFinite)||b.width<=0||b.height<=0)
      throw Error('Invalid image measurement');
    values.push(b.x,b.y,b.width,b.height);
  }
  return JSON.stringify(values.map(v=>Math.round(v*10)/10));
}
// Hidden CEF sources may pause animation frames. Timer fallback still requires valid measurements.
function frame() {
  return new Promise(resolve=>{
    let raf, timeout;
    const done=()=>{clearTimeout(timeout); if(raf!=null)cancelAnimationFrame(raf);resolve();};
    timeout=setTimeout(done,100);
    if(typeof requestAnimationFrame==='function')raf=requestAnimationFrame(done);
  });
}
function hideNow() {
  const canvas=$('titleCanvas');
  canvas.classList.remove('is-visible');canvas.style.visibility='hidden';
}
async function settle(id) {
  for(let attempt=0;attempt<5;attempt++) {
    if(id!==revision)return null;
    try {
      layout();
      const a=geometryStamp();
      await frame(); if(id!==revision)return null;
      const b=geometryStamp();
      await frame(); if(id!==revision)return null;
      const c=geometryStamp();
      if(a===b&&b===c)return c;
    }catch(error){if(attempt===4)console.warn('[IRL Title] Layout not ready',error);}
    await delay(80);
  }
  return null;
}
function requestRender(fields,force=false,immediate=false) {
  const sig=signature(fields);
  if(!force&&sig===requestedSignature&&(rendering||stableStamp!==null))return;
  desired={...fields};requestedSignature=sig;
  if(immediate)hideNow();
  init(desired).catch(report);
}
async function init(fields) {
  const id=++revision;
  clearTimeout(retryTimer);clearInterval(timer);
  rendering=true;stableStamp=null;
  const canvas=$('titleCanvas');
  try {
    if(canvas.style.visibility==='visible') {
      canvas.classList.remove('is-visible');
      await delay(FADE_OUT_MS);
      if(id!==revision)return;
    }
    hideNow();
    cfg={...defaults,...fields};selectProfile();
    const [fontsReady]=await Promise.all([loadFonts(id),loadImage(id)]);
    if(id!==revision)return;
    if(!fontsReady)throw Error('Fonts not ready');
    const stamp=await settle(id);
    if(id!==revision)return;
    if(stamp===null)throw Error('Layout not stable');
    stableStamp=stamp;
    canvas.style.visibility='visible';
    void getComputedStyle(canvas).opacity;
    canvas.classList.add('is-visible');
    timer=setInterval(()=>{
      if(id===revision&&!rendering&&visibleSubtitle()!==renderedSubtitle)
        requestRender(desired,true);
    },15000);
  }catch(error){
    if(id===revision){
      hideNow();stableStamp=null;
      console.warn('[IRL Title] Waiting for valid render',error);
      retryTimer=setTimeout(()=>{if(id===revision&&desired)requestRender(desired,true);},3000);
    }
  }finally{if(id===revision)rendering=false;}
}
function recoverVisibility() {
  if(document.hidden||rendering||!desired)return;
  try {
    if(stableStamp!==null&&geometryStamp()===stableStamp&&visibleSubtitle()===renderedSubtitle)return;
  }catch(_){}
  requestRender(desired,true,true);
}
document.addEventListener('visibilitychange',recoverVisibility);
window.addEventListener('resize',recoverVisibility);
window.addEventListener('obsSourceVisibleChanged',e=>{
  if(e.detail&&e.detail.visible===false)return;
  recoverVisibility();
});
window.addEventListener('obsSourceActiveChanged',e=>{
  if(e.detail&&e.detail.active===false)return;
  recoverVisibility();
});
// Settings management: export the original editor fields, not the active profile's overrides.
const settingsKeys = Object.keys(defaults);
const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
function snapshot() {
  const result = {};
  for (const k of settingsKeys) result[k] = rawFields && own(rawFields,k) ? rawFields[k] : defaults[k];
  result.widgetName = defaults.widgetName;
  return result;
}
function exportSettings() {
  const json = JSON.stringify({schemaVersion:1, widgetVersion:'1.5.0', exportedAt:new Date().toISOString(), settings:snapshot()},null,2);
  console.log('[IRL Title] SETTINGS EXPORT\n'+json);
  try {
    const url=URL.createObjectURL(new Blob([json],{type:'application/json'}));
    const link=document.createElement('a'); link.href=url; link.download='IRL_Title_Settings.json';
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  } catch(error) { console.warn('[IRL Title] Copy JSON from console.',error); }
}
async function importSettings() {
  const status=await SE_API.getOverlayStatus();
  if(role!=='master' || !status.isEditorMode) throw Error('Import is available only in the overlay editor');
  const parsed=JSON.parse(String(rawFields.settingsJson || ''));
  const source=parsed && own(parsed,'settings') ? parsed.settings : parsed;
  if(parsed && own(parsed,'schemaVersion') && parsed.schemaVersion!==1) throw Error('Unsupported settings schema');
  if(!source || typeof source!=='object' || Array.isArray(source)) throw Error('Expected a settings object');
  const changes=[];
  for(const k of settingsKeys) {
    if(k==='widgetName' || !own(source,k)) continue;
    let v=source[k]; const expected=defaults[k];
    if(k==='seasonUrl') {
      if(typeof v!=='string' && !Array.isArray(v) && !(v && typeof v.url==='string')) throw Error('Invalid seasonal image');
    } else if(typeof expected==='number') {
      if((typeof v!=='number' && typeof v!=='string') || String(v).trim()==='' || !Number.isFinite(Number(v))) throw Error('Invalid number: '+k);
      v=Number(v);
    } else if(typeof expected==='boolean') {
      if(typeof v!=='boolean' && ![0,1,'0','1','true','false','on'].includes(v)) throw Error('Invalid checkbox: '+k);
      v=[true,1,'1','true','on'].includes(v);
    } else if(typeof v!=='string') throw Error('Invalid text: '+k);
    changes.push([k,v]);
  }
  if(!changes.length) throw Error('No recognised settings');
  console.log('[IRL Title] PRE-IMPORT BACKUP\n'+JSON.stringify(snapshot(),null,2));
  // Batch field changes without reloading between individual fields.
  for(const [k,v] of changes) SE_API.setField(k,v,false);
  SE_API.setField('settingsJson','',true);
  console.log('[IRL Title] Import requested. Verify fields, then click Save.');
}
// Shared configuration: master writes only on explicit editor button.
const STORE_KEY = 'IRLTitleConfigV14';
const diagnosticKeys = ['debug','testBackground','testBackgroundColor'];
const sharedKeys = settingsKeys.filter(k => !['widgetName','sceneProfile'].includes(k));
const requiredKeys = sharedKeys.filter(k => !diagnosticKeys.includes(k));
let role = 'master', fixedScene = 'starting';
let epoch = 0, pollTimer, reading = false, readAgain = false;
let publishing = false;
const validScene = v => ['starting','ending','brb'].includes(v);
const report = error => console.error('[IRL Title]', error);
function sharedSnapshot() {
  const all = snapshot();
  return Object.fromEntries(sharedKeys.map(k => [k,all[k]]));
}
function validRecord(record) {
  return record && record.schemaVersion === 1 &&
    typeof record.publishId === 'string' && record.settings &&
    requiredKeys.every(k => own(record.settings,k));
}
async function publish() {
  if(role !== 'master' || publishing) return;
  publishing = true;
  try {
    const status = await SE_API.getOverlayStatus();
    if(role !== 'master' || !status.isEditorMode) throw Error('Publish only from master editor');
    const record = {schemaVersion:1, widgetVersion:'1.5.0',
      publishId: Date.now()+'-'+Math.random().toString(36).slice(2),
      publishedAt:new Date().toISOString(), settings:sharedSnapshot()};
    SE_API.store.set(STORE_KEY,record);
    for(let i=0;i<5;i++) {
      await delay(600);
      const saved = await bounded(SE_API.store.get(STORE_KEY),'Publish verification');
      if(validRecord(saved) && saved.publishId===record.publishId && diagnosticKeys.every(k=>own(saved.settings,k))) {
        console.log('[IRL Title] PUBLISH VERIFIED',record.publishedAt);
        return;
      }
    }
    throw Error('Publish not confirmed; check store before retrying');
  } finally { publishing=false; }
}
async function refreshShared() {
  if(role==='master') return;
  if(reading) {readAgain=true;return;}
  reading=true;
  const id=epoch;
  try {
    const record=await bounded(SE_API.store.get(STORE_KEY),'Shared settings');
    if(id!==epoch || role==='master') return;
    if(!validRecord(record)) throw Error('No valid published configuration; waiting for master');
    // Old V1.4/1.4.1 records did not publish diagnostics. Default to transparent.
    const fields={...defaults,...record.settings,sceneProfile:fixedScene};
    const sig=signature(fields);
    if(sig!==requestedSignature){
      console.log('[IRL Title] Received relevant configuration:',fixedScene,record.publishedAt);
      requestRender(fields);
    }
  } catch(error) { if(id===epoch) report(error); }
  finally {
    reading=false;
    if(readAgain) {readAgain=false;refreshShared();}
  }
}
function loadWidget(fields) {
  fields=fields||{};
  rawFields=JSON.parse(JSON.stringify(fields));
  ++epoch;++revision;
  clearInterval(pollTimer);clearInterval(timer);clearTimeout(retryTimer);
  desired=null;rendering=false;stableStamp=null;requestedSignature='';
  role=fields.widgetRole==='production'?'production':'master';
  fixedScene=validScene(fields.sceneProfile)?fields.sceneProfile:'starting';
  if(role==='master'){requestRender(fields);return;}
  hideNow();
  refreshShared();
  pollTimer=setInterval(refreshShared,15000);
}
window.addEventListener('onEventReceived',e=>{
  const detail=e.detail||{},event=detail.event||{};
  if(detail.listener==='kvstore:update') {
    if(event.data && event.data.key==='customWidget.'+STORE_KEY) refreshShared();
    return;
  }
  if(role!=='master' || !rawFields) return;
  if(detail.listener!=='widget-button' && event.listener!=='widget-button') return;
  if(event.field==='exportSettings') exportSettings();
  if(event.field==='importSettings') importSettings().catch(report);
  if(event.field==='publishSettings') publish().catch(report);
});
window.IRLTitleEngine = Object.freeze({version:'1.5.0', load:loadWidget});
})();
