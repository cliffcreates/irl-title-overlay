/* IRL Title Overlay V1.7.5 (Jost) */
(() => {
"use strict";
if (window.IRLTitleEngine) return;
const defaults = {
  "privacyTreatment":"natural",
  "privacyColors":12,
  "privacyDetail":12,
  "privacyBlur":24,
  "privacyMainTitle": "PRIVACY",
  "privacySubtitleMode": "custom",
  "privacySubtitle": "BACK IN A BIT",
  "privacyAlign": "center",
  "privacyOffset": 0,
  "privacyMargin": 128,
  "privacyMainShow": true,
  "privacySubShow": true,
  "privacyLiveShow": false,
  "privacySeasonShow": false,
  "privacyEffect": "ambient",
  "privacyPalette": "auto",
  "privacyTwitch": "",
  "privacyLighting": "auto",
  "privacyWeather": "neutral",
  "privacyBrightness": 100,
  "privacySpeed": 20,
  "privacyIntensity": 50,
  "privacyTile": 32,
  "privacyMotion": "organic",
  "widgetName": "IRL Title Overlay V1.7.5 (Jost)",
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
  const scene = ['starting','ending','brb','privacy'].includes(v.sceneProfile) ? v.sceneProfile : 'starting';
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
  const keys=Object.keys(defaults).filter(k=>! /^(starting|ending|brb|privacy)/.test(k) && k!=='widgetName');
  // Compare resolved scene content, not the other profiles.
  return JSON.stringify(keys.map(k=>v[k]).concat(
    ['SubtitleMode','Subtitle','Align','Offset'].map(s=>v[scene+s]), scene==='privacy'?Object.keys(defaults).filter(k=>k.startsWith('privacy')).map(k=>v[k]):[]));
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
  $('debugText').textContent=`V1.7.5 | 1920×1080 | Scene: ${activeScene} (${sceneSource}) | ${alignment} ${offset}px | ${zoneStatus} | Font: ${fontStatus}${left<96||right>1824||top<54||anchorBottom>1026?' | TITLE OUTSIDE SAFE AREA':''}`;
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
// V1.7.5: hidden layout validation and visibility recovery.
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
  show(bg,activeScene!=='privacy'&&yes('testBackground'));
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

// Privacy background is outside the fading SVG. No image is ever appended to the DOM.
let privacyState=null, privacyShield=null, previousBodyBackground=null;
function ensurePrivacyShield(){
  if(privacyShield)return privacyShield;
  previousBodyBackground=[document.body.style.getPropertyValue('background'),document.body.style.getPropertyPriority('background')];
  document.body.style.setProperty('background','#171717','important');
  const el=document.createElement('div');el.id='privacyShield';
  el.style.cssText='position:absolute;inset:0;background:#171717;pointer-events:none;overflow:hidden;';
  const title=document.getElementById('titleCanvas');title.parentNode.insertBefore(el,title);
  privacyShield=el;return el;
}
function stopPrivacy(){
  if(privacyState){privacyState.stop();privacyState=null;}
  if(privacyShield){privacyShield.remove();privacyShield=null;}
  if(previousBodyBackground){
    document.body.style.removeProperty('background');
    if(previousBodyBackground[0])document.body.style.setProperty('background',...previousBodyBackground);
    previousBodyBackground=null;
  }
}
function normalizeTwitch(input){
  let v=String(input||'').trim().toLowerCase();
  if(v.startsWith('@'))v=v.slice(1);
  if(/^[a-z0-9_]{1,25}$/.test(v))return v;
  const m=v.match(/^(?:https?:\/\/)?(?:www\.|m\.)?twitch\.tv\/([a-z0-9_]{1,25})\/?(?:[?#].*)?$/);
  if(!m||['directory','videos','settings','search','login','signup','downloads','inventory','subscriptions','wallet','drops','turbo'].includes(m[1]))return '';
  return m[1];
}
function makePrivacy(shield){
  const c=document.createElement('canvas');c.width=640;c.height=360;
  c.style.cssText='width:100%;height:100%;display:block;';shield.appendChild(c);
  const ctx=c.getContext('2d',{alpha:false});if(!ctx)throw Error('Privacy canvas unavailable');
  let settings={}, alive=true, raf=0, phase=0,last=0,prev=performance.now(), attempted=false, extracted=null, pending=null, timeout=0;
  let sourceState='Environmental fallback: no thumbnail', sourceURL='', tiny=null, capturedName='', capturedDetail=null,lastLight='night';
  let colors=['#171717','#526d7e','#344550','#625746','#91785a'];
  const fixed=colors.slice();
  function status(reason){sourceState=reason;console.log('[IRL Privacy]',reason);}
  function paintStatus(){if(!latest||![true,1,'true','1','on'].includes(latest.debug))return;const el=document.getElementById('debugText');if(el){const line=el.textContent.split(' | Privacy source:')[0];el.textContent=line+' | Privacy source: '+sourceState;}}
  const $=id=>({value:settings[id]});
  var cities={auckland:[-36.85,174.76,"Pacific/Auckland"],wellington:[-41.29,174.78,"Pacific/Auckland"],christchurch:[-43.53,172.63,"Pacific/Auckland"],queenstown:[-45.03,168.66,"Pacific/Auckland"],seoul:[37.57,126.98,"Asia/Seoul"],busan:[35.18,129.08,"Asia/Seoul"],tokyo:[35.68,139.69,"Asia/Tokyo"],sydney:[-33.87,151.21,"Australia/Sydney"],melbourne:[-37.81,144.96,"Australia/Melbourne"],singapore:[1.35,103.82,"Asia/Singapore"],london:[51.51,-.13,"Europe/London"],"new york":[40.71,-74.01,"America/New_York"]};

  function solar(d,lat,lon){var rad=Math.PI/180,n=(d.getTime()-Date.UTC(d.getUTCFullYear(),0,1))/86400000+1,g=2*Math.PI/365*(n-1),dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),ha=((d.getUTCHours()*60+d.getUTCMinutes()+d.getUTCSeconds()/60+eq+4*lon)/4-180)*rad;return Math.asin(Math.sin(lat*rad)*Math.sin(dec)+Math.cos(lat*rad)*Math.cos(dec)*Math.cos(ha))/rad;}

  function rgb(h){return [1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16);});}
function hex(a){return "#"+a.map(function(v){return Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,"0");}).join("");}
function mix(a,b,t){var x=rgb(a),y=rgb(b);return hex(x.map(function(v,i){return v*(1-t)+y[i]*t;}));}
function lum(h){var a=rgb(h);return .2126*a[0]+.7152*a[1]+.0722*a[2];}

  function getColors(v){
    const name=String(v.location||'').trim().toLowerCase().split(',')[0].trim(),loc=cities[name];
    let zone=v.zoneMode==='manual'?v.manualZone:v.zoneMode==='device'?undefined:loc?loc[2]:undefined;
    try{new Intl.DateTimeFormat('en',{timeZone:zone});}catch(_){zone=undefined;}
    const now=new Date(), elevation=loc?solar(now,loc[0],loc[1]):null;
    const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',hourCycle:'h23'}).format(now));
    const month=Number(new Intl.DateTimeFormat('en-GB',{timeZone:zone,month:'numeric'}).format(now));
    let season=['winter','spring','summer','autumn'][Math.floor(month%12/3)];
    if(loc&&loc[0]<0)season={winter:'summer',summer:'winter',spring:'autumn',autumn:'spring'}[season];
    if(!loc)season='unknown';
    const autoLight=elevation===null?(hour<6||hour>=20?'night':hour<8||hour>=18?'dawn':'day'):(elevation< -6?'night':elevation<10?'dawn':'day');
    const light=settings.lighting==='auto'?autoLight:settings.lighting;lastLight=light;
    const env={day:['#343c42','#8da8b5','#6b858e','#a99b81','#c0ae92'],dawn:['#23252d','#656e89','#485566','#8e7166','#b28c68'],night:fixed};
    let base=(env[light]||fixed).slice();
    const tint={summer:'#b5a18b',winter:'#8195a8',spring:'#849981',autumn:'#a18060'}[season];
    if(tint)base=base.map(v=>mix(v,tint,.06));
    const p=settings.palette;
    let result=p==='fixed'?fixed.slice():p==='auto'&&extracted?extracted.slice(0,settings.count).map((v,i)=>mix(v,base[Math.round(i*4/Math.max(1,Math.min(settings.count,extracted.length)-1))],.25)):base;
    if(p!=='fixed'){
      if(settings.treatment==='premium')result=result.map((v,i)=>mix(v,fixed[Math.round(i*4/Math.max(1,result.length-1))],.55));
      if(settings.treatment==='warm')result=result.map(v=>mix(v,'#bd956c',.32));
      if(settings.treatment==='cool')result=result.map(v=>mix(v,'#6388ae',.32));
      if(settings.treatment==='mono')result=result.map(v=>hex([lum(v),lum(v),lum(v)]));
    }
    const weather=settings.weather,wt={cloudy:'#80858a',rain:'#405060',fog:'#969c9f',snow:'#a1b5c3'}[weather];
    if(wt&&p!=='fixed')result=result.map(v=>mix(v,wt,.22));
    if(weather==='clear'&&p!=='fixed')result=result.map((v,i)=>mix(v,base[i%5],.12));
    const gain=settings.brightness/100*(p==='fixed'?1:light==='night'?.63:light==='dawn'?.84:1.15), cap=p==='fixed'?190:light==='night'?100:light==='dawn'?165:230;
    return result.map(v=>{let a=rgb(v).map(x=>x*gain),l=.2126*a[0]+.7152*a[1]+.0722*a[2];if(l>cap)a=a.map(x=>x*cap/l);return hex(a);});
  }
  function glow(x,y,r,col,alpha){var g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+"00");ctx.globalAlpha=alpha;ctx.fillStyle=g;ctx.fillRect(0,0,640,360);ctx.globalAlpha=1;}
function draw(t){var w=640,h=360,mode=$("mode").value,intensity=Number($("intensity").value)/100;
ctx.globalAlpha=1;ctx.fillStyle=colors[0];ctx.fillRect(0,0,w,h);

if(mode==="solid")return;
if((mode==='pixel'||mode==='blur')&&tiny&&settings.palette==='auto'){
  ctx.save();ctx.imageSmoothingEnabled=mode==='blur';
  if(mode==='blur'&&'filter' in ctx)ctx.filter='blur('+settings.blur+'px)';
  ctx.drawImage(tiny,mode==='blur'?-32:0,mode==='blur'?-32:0,mode==='blur'?704:640,mode==='blur'?424:360);
  ctx.restore();
  ctx.fillStyle='rgba(0,0,0,'+(lastLight==='night'?.40:lastLight==='dawn'?.22:.08)+')';ctx.fillRect(0,0,w,h);
  return;
}
if(mode==="mosaic"){var n=Math.max(12,Number($("tile").value)||32),drift=$("motion").value==="drift";for(var y=0;y<h;y+=n)for(var x=0;x<w;x+=n){var xx=x+(drift?t*15:0),yy=y+(drift?t*6:0),p=drift?0:t;var u=Math.max(0,Math.min(colors.length-1,(Math.sin(xx*.013+p*.17)+Math.cos(yy*.019-p*.13)+Math.sin((xx+yy)*.009+p*.09)+3)/6*(colors.length-1))),i=Math.floor(u);ctx.fillStyle=mix(colors[0],mix(colors[i],colors[Math.min(colors.length-1,i+1)],u-i),.4+.6*intensity);ctx.fillRect(x,y,n,n);}return;}
if(mode==="waves"){for(var i=0;i<7;i++){ctx.beginPath();ctx.moveTo(0,h);for(var x=0;x<=w;x+=4)ctx.lineTo(x,95+i*36+Math.sin(x*.008+t*.18+i*.7)*45);ctx.lineTo(w,h);ctx.closePath();ctx.fillStyle=colors[1+i%4];ctx.globalAlpha=.10+.20*intensity;ctx.fill();}ctx.globalAlpha=1;return;}
if(mode==="frost"||mode==="bokeh"){for(var j=0;j<(mode==="frost"?13:22);j++){var x=w*(.5+.49*Math.sin(j*23.13+t*.07)),y=h*(.5+.49*Math.cos(j*9.35+t*.09)),r=mode==="frost"?100+j%5*25:22+j%6*9;glow(x,y,r,colors[1+j%4],.12+.35*intensity);}return;}
var fixedMode=$("palette").value==="fixed";
if(fixedMode){glow(w*(.18+.045*Math.sin(t*.18)),h*(.2+.05*Math.cos(t*.15)),w*.47,colors[1],.5+.5*intensity);glow(w*(.86+.04*Math.cos(t*.14)),h*(.82+.04*Math.sin(t*.19)),w*.45,colors[4],.5+.5*intensity);}
else for(var j=0;j<colors.length-1;j++){var xx=w*(.5+.38*Math.sin(t*.09+j*2.2+4)),yy=h*(.5+.38*Math.cos(t*.08+j*1.9+4));glow(xx,yy,240,colors[j+1],(.4+.6*intensity)*Math.min(1,4/(colors.length-1)));}
if(mode==="particles"){for(var j=0;j<55;j++){var x=((j*137.3+t*(2+j%3))%w+w)%w,y=((j*71.2-t*(2+j%5))%h+h)%h;ctx.globalAlpha=(.12+j%4*.08)*intensity;ctx.fillStyle=colors[4];ctx.beginPath();ctx.arc(x,y,1+j%4,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;}
}

  const clamp=(v,min,max,d)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):d;
  const choose=(v,a,d)=>a.includes(v)?v:d;
  let latest=null;
  function tick(n){
    if(!alive)return;
    if(n-last>=1000/15){const delta=Math.min(100,n-prev);prev=n;last=n;if(settings.motion!=='static')phase+=delta/1000*settings.speed/20;
      try{draw(phase);paintStatus();}catch(e){console.warn('[IRL Privacy] Animation stopped; opaque fallback retained',e);c.style.display='none';return;}
    }
    raf=requestAnimationFrame(tick);
  }
  function capture(name){
    attempted=true;capturedName=name;capturedDetail=settings.detail;status('Loading Twitch thumbnail');
    const im=new Image();pending=im;im.crossOrigin='anonymous';
    function finish(){clearTimeout(timeout);im.onload=im.onerror=null;im.removeAttribute('src');pending=null;}
    timeout=setTimeout(()=>{finish();status('Environmental fallback: timeout');},12000);
    im.onerror=()=>{finish();status('Environmental fallback: thumbnail unavailable or CORS blocked');};
    im.onload=()=>{
      if(!alive){finish();return;}
      try{var s=document.createElement("canvas");s.width=48;s.height=27;var sc=s.getContext("2d",{willReadFrequently:true});sc.drawImage(im,0,0,48,27);var d=sc.getImageData(0,0,48,27).data,bins={};for(var i=0;i<d.length;i+=4){var r=d[i],g=d[i+1],b=d[i+2],k=[r>>5,g>>5,b>>5].join(","),v=bins[k]||(bins[k]={n:0,r:0,g:0,b:0});v.n++;v.r+=r;v.g+=g;v.b+=b;}var candidates=Object.values(bins).sort(function(a,b){return b.n-a.n;}).map(function(v){return hex([v.r/v.n,v.g/v.n,v.b/v.n]);});var selected=[candidates[0]];while(selected.length<24){var best=null,score=-1;candidates.forEach(function(h,j){if(selected.includes(h))return;var a=rgb(h),distance=Math.min.apply(null,selected.map(function(v){var b=rgb(v);return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);}));var z=distance/(1+j*.035);if(z>score){score=z;best=h;}});selected.push(best||selected[0]);}extracted=selected.sort(function(a,b){return lum(a)-lum(b);});

        if(role==='master'){
          tiny=document.createElement('canvas');tiny.width=settings.detail;tiny.height=Math.max(1,Math.round(settings.detail*9/16));
          tiny.getContext('2d',{alpha:false}).drawImage(s,0,0,tiny.width,tiny.height);
        }
        s.width=s.height=0;
        colors=getColors(latest);status('Twitch palette frozen ('+Math.min(settings.count,extracted.length)+' colours)');console.log('[IRL Privacy] Original CDN URL (diagnostic only):',sourceURL);
      }catch(e){extracted=null;tiny=null;status('Environmental fallback: pixel processing failed');}
      finally{finish();}
    };
    sourceURL='https://static-cdn.jtvnw.net/previews-ttv/live_user_'+name+'-640x360.jpg?probe='+Date.now();im.src=sourceURL;
  }
  function update(v){
    latest=v;
    settings={mode:choose(v.privacyEffect,['ambient','mosaic','frost','particles','waves','bokeh','solid','pixel','blur'],'ambient'),palette:choose(v.privacyPalette,['auto','fixed','environment'],'auto'),lighting:choose(v.privacyLighting,['auto','day','dawn','night'],'auto'),weather:choose(v.privacyWeather,['neutral','clear','cloudy','rain','fog','snow'],'neutral'),brightness:clamp(v.privacyBrightness,60,150,100),speed:clamp(v.privacySpeed,0,100,20),intensity:clamp(v.privacyIntensity,0,100,50),tile:clamp(v.privacyTile,12,96,32),motion:choose(v.privacyMotion,['organic','drift','static'],'organic')};
    settings.treatment=choose(v.privacyTreatment,['natural','premium','warm','cool','mono'],'natural');
    settings.count=Math.round(clamp(v.privacyColors,5,24,12));
    settings.detail=Math.round(clamp(v.privacyDetail,4,48,12));
    settings.blur=clamp(v.privacyBlur,12,100,24);
    const spatial=['pixel','blur'].includes(settings.mode);
    if(role!=='master'&&spatial)settings.mode='ambient';
    const name=normalizeTwitch(v.privacyTwitch);
    if(role==='master'&&attempted&&(name!==capturedName||settings.detail!==capturedDetail)){
      clearTimeout(timeout);if(pending){pending.onload=pending.onerror=null;pending.removeAttribute('src');pending=null;}
      attempted=false;extracted=null;tiny=null;
    }
    if(settings.palette==='fixed')status('Fixed Ambient palette');
    else if(settings.palette==='environment')status('Environmental palette selected');
    else if(!name)status('Environmental fallback: no valid Twitch channel');
    else if(extracted)status('Twitch palette frozen ('+Math.min(settings.count,extracted.length)+' colours)');
    if(role!=='master'&&spatial)console.warn('[IRL Privacy] Spatial preview mode replaced with Ambient in production');
    colors=getColors(v);draw(phase);
    if(!attempted&&settings.palette==='auto'&&/^[a-z0-9_]{1,25}$/.test(name))capture(name);
    if(!raf)raf=requestAnimationFrame(tick);paintStatus();
  }
  return {update,stop(){alive=false;cancelAnimationFrame(raf);clearTimeout(timeout);if(pending){pending.onload=pending.onerror=null;pending.removeAttribute('src');}c.remove();}};
}
function syncPrivacy(fields){
  const v=effective(fields);
  if(v.sceneProfile!=='privacy'){stopPrivacy();return;}
  const shield=ensurePrivacyShield();
  try{if(!privacyState)privacyState=makePrivacy(shield);privacyState.update(v);}
  catch(e){console.warn('[IRL Privacy] Opaque fallback retained',e);}
}

function requestRender(fields,force=false,immediate=false) {
  const sig=signature(fields);
  if(!force&&sig===requestedSignature&&(rendering||stableStamp!==null))return;
  desired={...fields};requestedSignature=sig;
  syncPrivacy(fields);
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
  const json = JSON.stringify({schemaVersion:1, widgetVersion:'1.7.5', exportedAt:new Date().toISOString(), settings:snapshot()},null,2);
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
const STORE_KEY = 'IRLTitleConfigV173Test';
const diagnosticKeys = ['debug','testBackground','testBackgroundColor'];
const sharedKeys = settingsKeys.filter(k => !['widgetName','sceneProfile'].includes(k));
const requiredKeys = sharedKeys.filter(k => !diagnosticKeys.includes(k) && !k.startsWith('privacy'));
let role = 'master', fixedScene = 'starting';
let epoch = 0, pollTimer, reading = false, readAgain = false;
let publishing = false;
const validScene = v => ['starting','ending','brb','privacy'].includes(v);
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
    const record = {schemaVersion:1, widgetVersion:'1.7.5',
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

/* Editor-only contextual dashboard proof of concept. Native fields remain authoritative. */
let dashRoot=null,dashDraft=null,dashBase=null,dashTab='scene',dashOpen=true,dashToken=0;
function removeDashboard(){
  if(dashRoot)dashRoot.remove();
  dashRoot=null;dashDraft=null;dashBase=null;
}
async function mountDashboard(fields,token){
  try{
    const status=await SE_API.getOverlayStatus();
    if(token!==dashToken||role!=='master'||!status||!status.isEditorMode)return;
    dashBase={...defaults,...fields};
    dashDraft={...dashBase};
    dashRoot=document.createElement('div');
    dashRoot.id='irlDashboard';
    dashRoot.style.cssText='position:absolute;left:24px;top:24px;width:470px;max-width:45%;max-height:calc(100% - 48px);overflow:auto;box-sizing:border-box;background:#20252c;color:white;padding:20px;z-index:2147483647;border:1px solid #687e91;border-radius:12px;font:22px/1.35 Arial,sans-serif;pointer-events:auto;text-align:left;';
    document.body.appendChild(dashRoot);
    renderDashboard();
  }catch(e){console.warn('[IRL Dashboard] Editor detection unavailable',e);}
}
function renderDashboard(){
  if(!dashRoot||!dashDraft)return;
  const root=dashRoot;
  root.replaceChildren();
  function node(tag,txt,parent=root){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;parent.appendChild(e);return e;}
  function button(txt,fn,parent=root){const e=node('button',txt,parent);e.type='button';e.style.cssText='background:#374554;color:white;border:1px solid #65788c;border-radius:6px;padding:9px 12px;margin:4px;font:inherit;cursor:pointer;';e.onclick=fn;return e;}
  function section(txt){const e=node('div',txt);e.style.cssText='font-weight:bold;margin:16px 0 6px';}
  function field(label,key,opts={}){
    const row=node('label');row.style.cssText='display:block;margin:9px 0;';
    node('div',label,row);
    const el=node(opts.options?'select':'input',undefined,row);
    if(opts.options){for(const [value,text] of opts.options){const o=node('option',text,el);o.value=value;}el.value=dashDraft[key];}
    else{el.type=opts.type||'text';if(el.type==='checkbox')el.checked=[true,1,'true','1','on'].includes(dashDraft[key]);else el.value=dashDraft[key]??'';if(opts.min!==undefined)el.min=opts.min;if(opts.max!==undefined)el.max=opts.max;if(opts.step!==undefined)el.step=opts.step;}
    el.style.cssText='font:inherit;color:#111;background:#fff;border-radius:4px;padding:5px;box-sizing:border-box;'+(el.type==='checkbox'?'width:24px;height:24px;':'width:100%;');
    el.onchange=()=>{
      let val=el.type==='checkbox'?el.checked:el.type==='number'?Number(el.value):el.value;
      if(el.type==='number'){if(el.value===''||!Number.isFinite(val)){el.value=dashDraft[key];return;}val=Math.max(opts.min??-Infinity,Math.min(opts.max??Infinity,val));}
      dashDraft[key]=val;
      requestRender(dashDraft);
      if(key==='sceneProfile')renderDashboard();else updateDashboardStatus();
    };
  }
  const header=node('div');header.style.cssText='display:flex;justify-content:space-between;align-items:center;';
  node('strong','IRL Master • 1.7.5',header);
  button(dashOpen?'Hide':'Show',()=>{dashOpen=!dashOpen;renderDashboard();},header);
  if(!dashOpen)return;
  field('Selected scene','sceneProfile',{options:[['starting','Starting Soon'],['ending','Ending Soon'],['brb','BRB'],['privacy','Privacy']]});
  const tabs=node('div');tabs.style.cssText='display:flex;flex-wrap:wrap;';
  for(const t of ['scene','design','media','advanced','settings']){
    const b=button(t[0].toUpperCase()+t.slice(1),()=>{dashTab=t;renderDashboard();},tabs);
    if(t===dashTab)b.style.background='#526d91';
  }
  const p=dashDraft.sceneProfile;
  if(dashTab==='scene'){
    section('Scene content');
    field('Main title',p==='starting'?'mainTitle':p+'MainTitle');
    field('Subtitle source',p+'SubtitleMode',{options:[['location-date','Location + date'],['location','Location'],['date','Date'],['custom','Custom'],['none','Disabled']]});
    field('Custom subtitle',p+'Subtitle');
    field('Vertical alignment',p+'Align',{options:[['top','Top'],['center','Centre'],['bottom','Bottom']]});
    field('Vertical offset (px)',p+'Offset',{type:'number',min:-540,max:540,step:1});
    field('Show LIVE',p==='starting'?'liveShow':p+'LiveShow',{type:'checkbox'});
    if(p==='starting')field('Location','location');
    if(p==='privacy'){
      section('Privacy');
      field('Background effect','privacyEffect',{options:[['ambient','Ambient'],['mosaic','Mosaic'],['frost','Frosted (current procedural)'],['particles','Particles'],['solid','Solid'],['blur','Blur preview'],['pixel','Pixel preview'],['waves','Waves (legacy)'],['bokeh','Bokeh (legacy)']]});
      field('Twitch username or URL','privacyTwitch');
      field('Colour source','privacyPalette',{options:[['auto','Automatic'],['fixed','Fixed Ambient'],['environment','Environment']]});
    }
  }else if(dashTab==='design'){
    section('Shared design');
    field('Main font size','mainSize',{type:'number',min:10,max:350});
    field('Subtitle font size','subSize',{type:'number',min:10,max:350});
    field('Title gap','titleGap',{type:'number',min:0,max:200});
  }else if(dashTab==='media'){
    section('Decorative graphic');
    field('Show seasonal image',p==='starting'?'seasonShow':p+'SeasonShow',{type:'checkbox'});
    node('p','Use native image selector for now. Scene-specific overrides, emotes and music are not part of this proof of concept.');
  }else if(dashTab==='advanced'){
    section('Diagnostics');
    field('Show debug guides','debug',{type:'checkbox'});
    field('Testing background','testBackground',{type:'checkbox'});
  }else{
    section('Settings management');
    node('p','Native Save, Export and Import remain available. Apply draft first; then save in StreamElements.');
    button('Publish applied settings to TEST',async()=>{
      if(dashboardDirty()){updateDashboardStatus('Apply draft first');return;}
      if(publishing){updateDashboardStatus('Publication already running');return;}
      try{updateDashboardStatus('Publishing…');await publish();updateDashboardStatus('Publish verified — TEST store');}
      catch(e){updateDashboardStatus('Publish failed: '+e.message);}
    });
  }
  const footer=node('div');footer.style.cssText='border-top:1px solid #65788c;margin-top:14px;padding-top:8px;';
  button('Apply draft to fields',applyDashboard,footer);
  button('Discard draft',()=>{dashDraft={...dashBase};requestRender(dashDraft);renderDashboard();},footer);
  const stat=node('div','',footer);stat.id='irlDashboardStatus';stat.style.cssText='font-size:18px;margin-top:8px;color:#b5d7ef;';
  updateDashboardStatus();
}
function dashboardChanges(){return dashDraft&&dashBase?Object.keys(defaults).filter(k=>k!=='widgetName'&&JSON.stringify(dashDraft[k])!==JSON.stringify(dashBase[k])):[];}
function dashboardDirty(){return dashboardChanges().length>0;}
function updateDashboardStatus(msg){
  const el=document.getElementById('irlDashboardStatus');
  if(el)el.textContent=msg||(dashboardDirty()?'Draft changes — not saved or published':'No unapplied dashboard changes');
}
async function applyDashboard(){
  if(role!=='master'||!dashDraft)return;
  const keys=dashboardChanges();
  if(!keys.length){updateDashboardStatus('Nothing to apply');return;}
  try{
    const status=await SE_API.getOverlayStatus();
    if(!status.isEditorMode||role!=='master')throw Error('Not in editor');
    const values=keys.map(k=>[k,dashDraft[k]]);
    updateDashboardStatus('Applying — verify native fields, then Save');
    // Keep native field data authoritative; request reload only on final field.
    for(let i=0;i<values.length;i++){
      const [k,v]=values[i];
      await Promise.resolve(SE_API.setField(k,v,i===values.length-1));
    }
  }catch(e){updateDashboardStatus('Apply failed: '+e.message);}
}

function loadWidget(fields) {
  fields=fields||{};
  const token=++dashToken;removeDashboard();
  rawFields=JSON.parse(JSON.stringify(fields));
  ++epoch;++revision;
  clearInterval(pollTimer);clearInterval(timer);clearTimeout(retryTimer);
  desired=null;rendering=false;stableStamp=null;requestedSignature='';
  role=fields.widgetRole==='production'?'production':'master';
  fixedScene=validScene(fields.sceneProfile)?fields.sceneProfile:'starting';
  if(fixedScene==='privacy')ensurePrivacyShield();else stopPrivacy();
  if(role==='master'){requestRender(fields);mountDashboard(fields,token);return;}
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
window.IRLTitleEngine = Object.freeze({version:'1.7.5', load:loadWidget});
})();
