/* IRL Title Overlay V1.7.8.8 (Jost) */
(() => {
"use strict";
if (window.IRLTitleEngine) return;
const defaults = {
  debugScale:140,
  privacyRendering:'auto',
  fontFailure:"hide",

  "seasonMode":"custom",
  "seasonExternalUrl":"",
  "privacyAmbientStrength":50,
  "privacyMosaicStrength":50,
  "privacyBlurStrength":32,
  "startingGraphicMode":"shared",
  "startingGraphicUrl":"",
  "startingGraphicExternalUrl":"",
  "startingGraphicWidth":400,
  "startingGraphicHeight":250,
  "startingGraphicScale":100,
  "startingGraphicGap":25,
  "startingGraphicX":0,
  "startingGraphicRotation":0,
  "startingGraphicOpacity":100,
  "startingGraphicLayer":"front",
  "startingGraphicAspect":true,
  "endingGraphicMode":"shared",
  "endingGraphicUrl":"",
  "endingGraphicExternalUrl":"",
  "endingGraphicWidth":400,
  "endingGraphicHeight":250,
  "endingGraphicScale":100,
  "endingGraphicGap":25,
  "endingGraphicX":0,
  "endingGraphicRotation":0,
  "endingGraphicOpacity":100,
  "endingGraphicLayer":"front",
  "endingGraphicAspect":true,
  "brbGraphicMode":"shared",
  "brbGraphicUrl":"",
  "brbGraphicExternalUrl":"",
  "brbGraphicWidth":400,
  "brbGraphicHeight":250,
  "brbGraphicScale":100,
  "brbGraphicGap":25,
  "brbGraphicX":0,
  "brbGraphicRotation":0,
  "brbGraphicOpacity":100,
  "brbGraphicLayer":"front",
  "brbGraphicAspect":true,
  "privacyGraphicMode":"shared",
  "privacyGraphicUrl":"",
  "privacyGraphicExternalUrl":"",
  "privacyGraphicWidth":400,
  "privacyGraphicHeight":250,
  "privacyGraphicScale":100,
  "privacyGraphicGap":25,
  "privacyGraphicX":0,
  "privacyGraphicRotation":0,
  "privacyGraphicOpacity":100,
  "privacyGraphicLayer":"front",
  "privacyGraphicAspect":true,
  "privacyPixelStrength":65,
  "privacyPhotoWidth":200,
  "privacyPhotoRadius":50,
  "privacyParticles":false,
  "privacySolidColor":"#171717",
  "privacyTreatment":"natural",
  "privacyColors":10,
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
  "privacyEffect": "frost",
  "privacyPalette": "auto",
  "privacyTwitch": "",
  "privacyLighting": "auto",
  "privacyWeather": "neutral",
  "privacyBrightness": 85,
  "privacySpeed": 20,
  "privacyIntensity": 50,
  "privacyTile": 56,
  "privacyMotion": "organic",
  "widgetName": "IRL Title Overlay V1.7.8 (Jost)",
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
  "testBackgroundColor": "#171717",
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
  "endingSubtitle": "THANKS FROM @CLIFFCREATES",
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
  el.style.fontFamily=systemFontActive?'Arial Black, Arial, sans-serif':embeddedFontActive?'"IRL Jost Embedded", Arial, sans-serif':`${str(live?'liveFontFamily':'fontFamily')}, "Arial Black", Arial, sans-serif`;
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
const graphicDefaults={"Mode":"shared","Url":"","Width":400,"Height":250,"Scale":100,"Gap":25,"X":0,"Rotation":0,"Opacity":100,"Layer":"front","Aspect":true};
const graphicTransforms={"Width":400,"Height":250,"Scale":100,"Gap":25,"X":0,"Rotation":0,"Opacity":100,"Layer":"front","Aspect":true};
function blurRadius(strength){const n=Number(strength);return Math.round(3+147*(Number.isFinite(n)&&strength!==null&&strength!==''?Math.max(0,Math.min(100,n)):32)/100);}
function effective(fields) {
  const v = {...defaults,...fields};
  const scene = ['starting','ending','brb','privacy'].includes(v.sceneProfile) ? v.sceneProfile : 'starting';
  v.sceneProfile = scene;
  if(scene!=='starting') for(const [k,suffix] of Object.entries(profileMap)) v[k]=v[scene+suffix];
  const mode=v[scene+'GraphicMode'];
  if(mode==='none')v.seasonShow=false;
  if(mode==='shared'){
    if(v.seasonMode==='none')v.seasonShow=false;
    if(v.seasonMode==='url'||v.seasonMode==='emote')v.seasonUrl=/^https:\/\//i.test(String(v.seasonExternalUrl||''))?v.seasonExternalUrl:'';
  }
  if(mode==='custom'||mode==='url'||mode==='emote'){
    for(const suffix of Object.keys(graphicTransforms))v['season'+suffix]=v[scene+'Graphic'+suffix];
    v.seasonUrl=(mode==='url'||mode==='emote')?(/^https:\/\//i.test(String(v[scene+'GraphicExternalUrl']||''))?v[scene+'GraphicExternalUrl']:''):v[scene+'GraphicUrl'];
  }
  return v;
}
function selectProfile() {
  cfg=effective(cfg);
  activeScene=cfg.sceneProfile;
  sceneSource=role==='master'?'master preview':'shared store';
}
function signature(fields) {
  const v=effective(fields), scene=v.sceneProfile;
  const keys=Object.keys(defaults).filter(k=>! /^(starting|ending|brb|privacy)/.test(k) && !['widgetName','seasonMode','seasonExternalUrl'].includes(k));
  // Compare resolved scene content, not the other profiles.
  return JSON.stringify(keys.map(k=>v[k]).concat(Object.values(simulations),scene==='privacy'?renderingPolicy(v.privacyRendering,role==='production'&&fixedScene==='privacy',localRenderingOverride):null,
    ['SubtitleMode','Subtitle','Align','Offset'].map(s=>v[scene+s]), scene==='privacy'?Object.keys(defaults).filter(k=>k.startsWith('privacy')&&!k.startsWith('privacyGraphic')).map(k=>v[k]):[]));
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
  applyDebugScale($('debugText'),cfg.debugScale);
  $('debugText').textContent=`V1.7.8.8 | 1920×1080 | Scene: ${activeScene} (${sceneSource}) | ${alignment} ${offset}px | ${zoneStatus} | Font: ${fontStatus}${left<96||right>1824||top<54||anchorBottom>1026?' | TITLE OUTSIDE SAFE AREA':''}`;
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
  if(!yes('seasonShow')||!url||simulated('simGraphic')) return;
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
let embeddedFontsPromise=null;
async function embeddedFonts(){
  if(simulated('simEmbeddedFont'))throw Error('Simulated embedded font failure');
  if(!document.fonts||typeof FontFace!=='function')throw Error('Font Loading API unavailable');
  if(!embeddedFontsPromise){
    embeddedFontsPromise=Promise.all(['normal','italic'].map(style=>{
      const data=window.IRLTitleBundledFonts?.[style];
      if(!data)throw Error('Bundled font unavailable');
      const face=new FontFace('IRL Jost Embedded','url(data:font/ttf;base64,'+data+')',{weight:'100 900',style});
      return face.load().then(f=>{document.fonts.add(f);return f;});
    })).catch(e=>{embeddedFontsPromise=null;throw e;});
  }
  return bounded(embeddedFontsPromise,'Embedded Jost');
}
let embeddedFontActive=false,systemFontActive=false;
async function loadFonts(id) {
  embeddedFontActive=false;systemFontActive=false;
  const branded=str('fontFamily').toLowerCase()==='jost'&&str('liveFontFamily').toLowerCase()==='jost'&&num('fontWeight')===900&&num('liveFontWeight')===900;
  if(branded){
    try{await embeddedFonts();if(id!==revision)return false;embeddedFontActive=true;fontStatus='embedded Jost';return true;}
    catch(e){console.warn('[IRL Fonts] Embedded Jost unavailable',e.message);}
  }

  const url=str('fontUrl').trim();
  fontStatus=url?'loading':'fallback / local';
  if(fontLink && fontHref!==url){fontLink.remove();fontLink=null;fontPromise=null;}
  if(!url){systemFontActive=str('fontFailure')==='system';fontStatus=systemFontActive?'system fallback':'font unavailable / hidden';return systemFontActive;}
  try {
    if(simulated('simWebFont'))throw Error('Simulated web font failure');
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
      systemFontActive=str('fontFailure')==='system';fontStatus=systemFontActive?'system fallback':'font unavailable / hidden';
      if(fontLink)fontLink.remove();
      fontLink=null;fontPromise=null;fontHref=null;
      console.warn('[IRL Resilience] Web font unavailable;',fontStatus,error);
    }
    return id===revision&&str('fontFailure')==='system';
  }
}
// V1.7.8: hidden layout validation and visibility recovery.
let rawFields=null, desired=null, rendering=false, retryTimer;
let stableStamp=null, renderedSubtitle='', requestedSignature='';
const debugBases=new WeakMap();
function applyDebugScale(el,value){
  if(!el)return;
  if(!debugBases.has(el)){
    const base=parseFloat(getComputedStyle(el).fontSize)||24;
    debugBases.set(el,base);
  }
  const n=Number(value);
  const scale=Number.isFinite(n)&&n>0?Math.max(100,Math.min(180,n)):140;
  el.style.fontSize=(debugBases.get(el)*scale/100)+'px';
}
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
let privacyState=null, privacyShield=null, previousBodyBackground=null, previousRootBackground=null, privacyWatchdog=0;
const STARTUP_AMBIENT="radial-gradient(ellipse at 15% 15%, #405664 0%, transparent 48%), radial-gradient(ellipse at 86% 85%, #665640 0%, transparent 45%), #171717";
let simulations={}, lastPublication=null, lastPublicationChannel='', currentChannel='';
const simulated=k=>simulations[k]===true||simulations[k]==='true';
function ensurePrivacyShield(){
  if(privacyShield){
    document.documentElement.style.setProperty('background',STARTUP_AMBIENT,'important');
    document.body.style.setProperty('background',STARTUP_AMBIENT,'important');
    const title=document.getElementById('titleCanvas');
    if(!privacyShield.isConnected&&title?.parentNode)title.parentNode.insertBefore(privacyShield,title);
    return privacyShield;
  }
  previousRootBackground=[document.documentElement.style.getPropertyValue('background'),document.documentElement.style.getPropertyPriority('background')];
  document.documentElement.style.setProperty('background',STARTUP_AMBIENT,'important');
  previousBodyBackground=[document.body.style.getPropertyValue('background'),document.body.style.getPropertyPriority('background')];
  document.body.style.setProperty('background',STARTUP_AMBIENT,'important');
  const el=document.createElement('div');el.id='privacyShield';
  el.style.cssText='position:fixed;inset:0;pointer-events:none;overflow:hidden;';el.style.background=STARTUP_AMBIENT;
  const title=document.getElementById('titleCanvas');title.parentNode.insertBefore(el,title);
  privacyShield=el;return el;
}
function stopPrivacy(){
  clearInterval(privacyWatchdog);privacyWatchdog=0;
  if(privacyState){privacyState.stop();privacyState=null;}
  if(privacyShield){privacyShield.remove();privacyShield=null;}
  if(previousBodyBackground){
    document.body.style.removeProperty('background');
    if(previousBodyBackground[0])document.body.style.setProperty('background',...previousBodyBackground);
    previousBodyBackground=null;
  }
  if(previousRootBackground){document.documentElement.style.removeProperty('background');if(previousRootBackground[0])document.documentElement.style.setProperty('background',...previousRootBackground);previousRootBackground=null;}
}
function normalizeTwitch(input){
  let v=String(input||'').trim().toLowerCase();
  if(v.startsWith('@'))v=v.slice(1);
  if(/^[a-z0-9_]{1,25}$/.test(v))return v;
  const m=v.match(/^(?:https?:\/\/)?(?:www\.|m\.)?twitch\.tv\/([a-z0-9_]{1,25})\/?(?:[?#].*)?$/);
  if(!m||['directory','videos','settings','search','login','signup','downloads','inventory','subscriptions','wallet','drops','turbo'].includes(m[1]))return '';
  return m[1];
}
function pixelWidth(strength){
  const n=Number(strength);
  const v=Number.isFinite(n)&&strength!==null&&strength!==''?Math.max(0,Math.min(100,n)):65;
  return Math.round(142-134*v/100);
}
function likelyOfflinePlaceholder(d,w=48,h=27){
  let neutral=0,total=0,outer=0,outerNeutral=0,outerSum=0,outerSq=0,centerContrast=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4,r=d[i],g=d[i+1],b=d[i+2],l=(r+g+b)/3;
    const n=Math.max(r,g,b)-Math.min(r,g,b)<=20;
    total++;if(n)neutral++;
    if(x<w*.20||x>=w*.80||y<h*.15||y>=h*.85){outer++;if(n)outerNeutral++;outerSum+=l;outerSq+=l*l;}
  }
  const mean=outerSum/outer,sd=Math.sqrt(Math.max(0,outerSq/outer-mean*mean));
  for(let y=Math.floor(h*.25);y<h*.75;y++)for(let x=Math.floor(w*.30);x<w*.70;x++){
    const i=(y*w+x)*4,l=(d[i]+d[i+1]+d[i+2])/3;if(Math.abs(l-mean)>22)centerContrast++;
  }
  return neutral/total>.97&&outerNeutral/outer>.99&&mean>=18&&mean<=100&&sd<5&&centerContrast>total*.045;
}
function makePrivacy(shield){
  const c=document.createElement('canvas');c.width=640;c.height=360;
  c.style.cssText='width:100%;height:100%;display:block;opacity:0;transition:opacity 300ms ease;';shield.appendChild(c);
  const ctx=c.getContext('2d',{alpha:false});if(!ctx)throw Error('Privacy canvas unavailable');
  let settings={}, alive=true, raf=0, phase=0,last=0,prev=performance.now(), attempted=false, extracted=null, pending=null, timeout=0;
  let sourceState='Environmental fallback: no thumbnail', sourceURL='', tiny=null, capturedName='', capturedDetail=null,lastLight='night', frozenFrame=null, photo=null, photoKey='';
  let colors=['#171717','#526d7e','#344550','#625746','#91785a'];
  const fixed=colors.slice();
  function status(reason){sourceState=reason;console.log('[IRL Privacy]',reason);}
  function paintStatus(){
    if(!latest||![true,1,'true','1','on'].includes(latest.debug))return;
    const el=document.getElementById('debugText');if(!el)return;
    const svgNS='http://www.w3.org/2000/svg';
    const base=(el.firstElementChild?el.firstElementChild.textContent:el.textContent.split(' | Privacy source:')[0]).split(' | Engine:')[0];
    const detail=photo&&settings.mode==='pixel'?' | Pixelation: '+settings.detail+'x'+Math.max(1,Math.round(settings.detail*9/16)):photo&&settings.mode==='frost'?' | Frosted: '+settings.detail+'px / radius '+settings.blur+'px':'';
    const lines=[base, viewportStatus(),'Engine: embedded | Config: '+configSource,'Session '+session+' | Requests '+captures+(capturedAt?' | Captured '+new Date(capturedAt).toISOString().slice(11,19)+' UTC':''),'Privacy source: '+sourceState+detail,'Render: '+drawState+' | Draws '+drawCount+' | Uptime '+Math.floor((Date.now()-started)/1000)+'s','Compatibility: '+(settings.policy?.requested||'auto')+' | Local: '+(settings.policy?.local||'inherit')+' | Effective: '+(settings.policy?.effective||'static'),'Titles: main '+(latest.mainShow?'on':'off')+' | sub '+(latest.subShow?'on':'off'),'Startup ms: shield '+(startupMarks.opaque??'—')+' | config '+(startupMarks.config??'—')+' | assets '+(startupMarks.assets??'—')+' | titles '+(startupMarks.titles??'—')];
    applyDebugScale(el,latest.debugScale);
    const stamp=JSON.stringify([lines,latest.debugScale]);
    if(el.getAttribute('data-irl-debug')===stamp&&el.children.length>=8)return;
    el.textContent='';
    const x='110';el.setAttribute('x',x);el.setAttribute('y','86');
    // Wrap at word boundaries within the 1920-wide safe area.
    let index=0;
    function addLine(line){const span=document.createElementNS(svgNS,'tspan');span.setAttribute('x',x);span.setAttribute('dy',index++===0?'0':'1.18em');span.textContent=line;el.appendChild(span);return span;}
    for(const line of lines){let span=addLine('');let part='';for(const word of line.split(' ')){const next=part?part+' '+word:word;span.textContent=next;if(part&&typeof span.getComputedTextLength==='function'&&span.getComputedTextLength()>1690){span.textContent=part;span=addLine(word);part=word;}else part=next;}}
    el.setAttribute('data-irl-debug',stamp);
  }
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

if(mode==="solid"){ctx.fillStyle=settings.solid;ctx.fillRect(0,0,w,h);return;}
if((mode==='pixel'||mode==='blur'||mode==='frost')&&photo&&settings.palette==='auto'){
  ctx.drawImage(photo,0,0,w,h);return;
}
if(mode==='blur'||mode==='pixel'||mode==='frost')mode='ambient';
if(mode==="mosaic"){var n=Math.max(12,Number($("tile").value)||32),drift=$("motion").value==="drift";for(var y=0;y<h;y+=n)for(var x=0;x<w;x+=n){var xx=x+(drift?t*15:0),yy=y+(drift?t*6:0),p=drift?0:t;var u=Math.max(0,Math.min(colors.length-1,(Math.sin(xx*.013+p*.17)+Math.cos(yy*.019-p*.13)+Math.sin((xx+yy)*.009+p*.09)+3)/6*(colors.length-1))),i=Math.floor(u);ctx.fillStyle=mix(colors[0],mix(colors[i],colors[Math.min(colors.length-1,i+1)],u-i),.4+.6*intensity);ctx.fillRect(x,y,n,n);}return;}
if(mode==="waves"){for(var i=0;i<7;i++){ctx.beginPath();ctx.moveTo(0,h);for(var x=0;x<=w;x+=4)ctx.lineTo(x,95+i*36+Math.sin(x*.008+t*.18+i*.7)*45);ctx.lineTo(w,h);ctx.closePath();ctx.fillStyle=colors[1+i%4];ctx.globalAlpha=.10+.20*intensity;ctx.fill();}ctx.globalAlpha=1;return;}
if(mode==="frost"||mode==="bokeh"){for(var j=0;j<(mode==="frost"?13:22);j++){var x=w*(.5+.49*Math.sin(j*23.13+t*.07)),y=h*(.5+.49*Math.cos(j*9.35+t*.09)),r=mode==="frost"?100+j%5*25:22+j%6*9;glow(x,y,r,colors[1+j%4],.12+.35*intensity);}return;}
var fixedMode=$("palette").value==="fixed";
if(fixedMode){glow(w*(.18+.045*Math.sin(t*.18)),h*(.2+.05*Math.cos(t*.15)),w*.47,colors[1],.5+.5*intensity);glow(w*(.86+.04*Math.cos(t*.14)),h*(.82+.04*Math.sin(t*.19)),w*.45,colors[4],.5+.5*intensity);}
else for(var j=0;j<Math.min(4,colors.length-1);j++){var xx=w*(.5+.38*Math.sin(t*.09+j*2.2+4)),yy=h*(.5+.38*Math.cos(t*.08+j*1.9+4));glow(xx,yy,240,colors[Math.max(1,Math.round((j+1)*(colors.length-1)/4))],.4+.6*intensity);}
if(mode==="particles"||settings.particles){for(var j=0;j<55;j++){var x=((j*137.3+t*(2+j%3))%w+w)%w,y=((j*71.2-t*(2+j%5))%h+h)%h;ctx.globalAlpha=(.12+j%4*.08)*intensity;ctx.fillStyle=colors[4];ctx.beginPath();ctx.arc(x,y,1+j%4,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;}
}

  const clamp=(v,min,max,d)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):d;
  const choose=(v,a,d)=>a.includes(v)?v:d;
  let lastSimThumbnail=false;
  let latest=null, session=1, captures=0, capturedAt=null, suspended=false, fadeStart=null, transitionFrom=null;
  const started=Date.now();let drawCount=0,drawState='startup Ambient',lastDrawAt=0,waiting=false,failed=false;
  function discardCapture(){
    waiting=false;failed=false;
    clearTimeout(timeout);
    if(pending){pending.onload=pending.onerror=null;pending.removeAttribute('src');pending=null;}
    attempted=false;extracted=null;frozenFrame=null;photo=null;photoCache=null;photoKey='';capturedName='';capturedAt=null;fadeStart=null;transitionFrom=null;
  }
  function lifecycle(active,reason){
    if(!alive)return;
    if(!active){
      if(suspended)return;
      suspended=true;discardCapture();
      cancelAnimationFrame(raf);raf=0;removeCSS();shield.style.background=STARTUP_AMBIENT;c.style.opacity='0';drawState='suspended / opaque shield';
      console.log('[IRL Privacy] INACTIVE',reason,'session',session);
      return;
    }
    if(!suspended)return;
    suspended=false;session++;
    console.log('[IRL Privacy] ACTIVE',reason,'session',session);
    if(latest)update(latest);
  }
  function refresh(reason){
    if(!alive||!latest)return;
    discardCapture();session++;
    console.log('[IRL Privacy] REFRESH',reason,'session',session);
    update(latest);
  }
  function drawFrame(){
    drawCount++;lastDrawAt=Date.now();
    draw(phase);
    if(transitionFrom&&fadeStart!==null){
      const t=Math.min(1,(performance.now()-fadeStart)/300);
      if(t<1){ctx.globalAlpha=1-t;ctx.drawImage(transitionFrom,0,0,640,360);ctx.globalAlpha=1;}
      else{transitionFrom=null;fadeStart=null;}
    }
  }
  function isPhoto(){return !!photo&&settings.palette==='auto'&&['frost','blur','pixel'].includes(settings.mode);}
  function motionEnabled(){return !suspended&&!waiting&&!isPhoto()&&settings.mode!=='solid'&&settings.motion!=='static'&&settings.speed>0&&settings.compatibility!=='static';}
  function animated(){return motionEnabled()&&settings.compatibility==='full';}
  function schedule(){
    if(alive&&!raf&&!failed&&animated())raf=requestAnimationFrame(tick);
  }
  // Lightweight gradients are rendered by CSS, with no JavaScript frame loop.
  let cssLayer=null,cssStyle=null;
  function removeCSS(){if(cssLayer){cssLayer.remove();cssLayer=null;}}
  function cssAmbient(){
    removeCSS();
    if(!cssStyle){
      cssStyle=document.createElement('style');
      cssStyle.textContent='@keyframes irlDriftA184{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(12%,9%) scale(1.12)}} @keyframes irlDriftB184{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-11%,-8%) scale(1.1)}}';
      document.head.appendChild(cssStyle);
    }
    cssLayer=document.createElement('div');
    cssLayer.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none;';
    cssLayer.style.backgroundColor=colors[0];
    const moving=motionEnabled();
    const duration=Math.max(8,Math.min(180,400/Math.max(1,settings.speed)));
    const strength=.4+.6*settings.intensity/100;
    for(let i=0;i<2;i++){
      const glow=document.createElement('div');
      glow.style.cssText='position:absolute;inset:-20%;pointer-events:none;';
      glow.style.background='radial-gradient(ellipse at '+(i?'76% 76%':'24% 24%')+', '+colors[i?colors.length-1:1]+' 0%, transparent 48%)';
      glow.style.opacity=String(strength);
      if(moving)glow.style.animation=(i?'irlDriftB184':'irlDriftA184')+' '+(duration*(i?1.3:1))+'s ease-in-out infinite';
      cssLayer.appendChild(glow);
    }
    if(settings.particles||settings.mode==='particles'){
      for(let i=0;i<12;i++){
        const dot=document.createElement('span');
        dot.style.cssText='position:absolute;border-radius:50%;pointer-events:none;';
        dot.style.left=((i*37)%96)+'%';dot.style.top=((i*23)%94)+'%';
        dot.style.width=dot.style.height=(2+i%4)+'px';dot.style.background=colors[colors.length-1];dot.style.opacity=String(strength*.5);
        if(moving)dot.style.animation='irlDriftA184 '+(duration+i)+'s ease-in-out infinite';
        cssLayer.appendChild(dot);
      }
    }
    shield.appendChild(cssLayer);
    c.style.opacity='0';
    drawState=moving?'CSS animation':'static CSS Ambient';
  }
  function renderBackground(){
    if(!alive)return;
    cancelAnimationFrame(raf);raf=0;
    removeCSS();shield.style.background=STARTUP_AMBIENT;
    c.style.transition=settings.compatibility==='static'?'none':'opacity 300ms ease';
    if(suspended||waiting){
      c.style.opacity='0';
      drawState=suspended?'suspended / opaque shield':'startup Ambient / loading';
      paintStatus();return;
    }
    try{
      failed=false;c.style.display='block';
      if(settings.mode==='solid'){
        shield.style.background=settings.solid;c.style.opacity='0';drawState='static CSS';
      }else if(!isPhoto()&&settings.compatibility!=='full'&&['ambient','frost','blur','pixel','particles','waves','bokeh'].includes(settings.mode)){
        cssAmbient();
      }else{
        shield.style.background=STARTUP_AMBIENT;
        // Keep the CSS base opaque; reveal the first processed frame over it.
        transitionFrom=null;fadeStart=null;drawFrame();c.style.opacity='1';
        drawState=isPhoto()?'static bitmap':animated()?'animated canvas':settings.mode==='mosaic'?'static mosaic':'static canvas';
      }
      lastDrawAt=Date.now();schedule();paintStatus();
    }catch(e){failed=true;c.style.opacity='0';shield.style.background=STARTUP_AMBIENT;drawState='opaque fallback';console.warn('[IRL Privacy] Draw failure',e);}
  }
  function tick(n){
    raf=0;
    if(!alive||!animated()||failed)return;
    if(n-last>=1000/15){
      const delta=Math.min(100,n-prev);prev=n;last=n;phase+=delta/1000*settings.speed/20;
      try{drawFrame();}catch(e){failed=true;c.style.opacity='0';drawState='opaque fallback';console.warn('[IRL Privacy] Animation stopped',e);return;}
    }
    schedule();
  }
  function health(){
    if(!alive)return;
    if(!c.isConnected){shield.appendChild(c);renderBackground();}
    else if(cssLayer&&!cssLayer.isConnected){renderBackground();}
    if(!suspended&&!waiting&&latest){
      if(failed||animated()&&Date.now()-lastDrawAt>5000){
        console.warn('[IRL Privacy] Watchdog repaint',drawState);renderBackground();
      }
    }
    paintStatus();
  }

  // Process the frozen source into an opaque bitmap before any visible draw.
  // Three separable box passes approximate a Gaussian blur; radius is expressed
  // in 1920-wide design pixels, not OBS Dual Kawase units.
  function rebuildPhoto(){
    photo=null;
    if(!frozenFrame||settings.palette!=='auto'||!['frost','blur','pixel'].includes(settings.mode))return;
    const key=JSON.stringify([settings.mode,settings.detail,settings.mode==='pixel'?0:settings.blur,settings.brightness,lastLight]);
    if(photoKey===key&&photoCache){photo=photoCache;return;}
    const small=document.createElement('canvas');small.width=settings.detail;small.height=Math.max(1,Math.round(settings.detail*9/16));
    small.getContext('2d',{alpha:false}).drawImage(frozenFrame,0,0,small.width,small.height);
    const out=document.createElement('canvas');out.width=640;out.height=360;
    const oc=out.getContext('2d',{alpha:false,willReadFrequently:true});oc.imageSmoothingEnabled=settings.mode!=='pixel';oc.drawImage(small,0,0,640,360);
    const data=oc.getImageData(0,0,640,360),w=640,h=360;
    let src=data.data,tmp=new Uint8ClampedArray(src.length);
    const radius=Math.max(1,Math.round(settings.blur/3/Math.sqrt(3)));
    function pass(from,to,horizontal){
      const lines=horizontal?h:w,length=horizontal?w:h,step=horizontal?4:w*4;
      for(let l=0;l<lines;l++){
        const base=horizontal?l*w*4:l*4;
        for(let ch=0;ch<3;ch++){
          let sum=0;
          for(let k=-radius;k<=radius;k++)sum+=from[base+Math.max(0,Math.min(length-1,k))*step+ch];
          for(let x=0;x<length;x++){
            const i=base+x*step+ch;to[i]=sum/(2*radius+1);
            sum+=from[base+Math.min(length-1,x+radius+1)*step+ch]-from[base+Math.max(0,x-radius)*step+ch];
          }
        }
      }
    }
    if(settings.mode!=='pixel'){for(let j=0;j<3;j++){pass(src,tmp,true);pass(tmp,src,false);}}
    const gain=settings.brightness/100*(lastLight==='night'?.72:lastLight==='dawn'?.88:1);
    for(let i=0;i<src.length;i+=4){src[i]*=gain;src[i+1]*=gain;src[i+2]*=gain;src[i+3]=255;}
    oc.putImageData(data,0,0);small.width=small.height=0;
    photo=photoCache=out;photoKey=key;
  }
  let photoCache=null;

  function capture(name){
    if(simulated('simThumbnail')){attempted=true;capturedName=name;waiting=false;status('Environmental fallback: simulated thumbnail outage');renderBackground();return;}
    attempted=true;waiting=true;capturedName=name;capturedDetail=settings.detail;captures++;status('Loading Twitch thumbnail — session '+session+', request '+captures);
    const im=new Image();pending=im;im.crossOrigin='anonymous';
    function finish(){if(pending!==im)return;clearTimeout(timeout);im.onload=im.onerror=null;im.removeAttribute('src');pending=null;waiting=false;renderBackground();}
    timeout=setTimeout(()=>{status('Environmental fallback: timeout');finish();},12000);
    im.onerror=()=>{status('Environmental fallback: thumbnail unavailable or CORS blocked');finish();};
    im.onload=()=>{
      if(!alive||suspended||pending!==im){finish();return;}
      try{
        // Reject clearly non-preview dimensions and uniform/near-uniform placeholders.
        // A normal-looking offline image cannot be reliably identified without a live-status API.
        if(im.naturalWidth<160||im.naturalHeight<90||Math.abs(im.naturalWidth/im.naturalHeight-16/9)>.15)throw Error('Unexpected thumbnail dimensions');
        var s=document.createElement("canvas");s.width=48;s.height=27;var sc=s.getContext("2d",{willReadFrequently:true});sc.drawImage(im,0,0,48,27);var d=sc.getImageData(0,0,48,27).data,bins={};for(var i=0;i<d.length;i+=4){var r=d[i],g=d[i+1],b=d[i+2],k=[r>>5,g>>5,b>>5].join(","),v=bins[k]||(bins[k]={n:0,r:0,g:0,b:0});v.n++;v.r+=r;v.g+=g;v.b+=b;}const counts=Object.values(bins).map(v=>v.n);
        if(likelyOfflinePlaceholder(d))throw Error('Likely Twitch offline placeholder');
        if(counts.length<2||Math.max(...counts)>=48*27*.995)throw Error('Uniform thumbnail / possible placeholder');

        var candidates=Object.values(bins).sort(function(a,b){return b.n-a.n;}).map(function(v){return hex([v.r/v.n,v.g/v.n,v.b/v.n]);});var selected=[candidates[0]];while(selected.length<24){var best=null,score=-1;candidates.forEach(function(h,j){if(selected.includes(h))return;var a=rgb(h),distance=Math.min.apply(null,selected.map(function(v){var b=rgb(v);return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);}));var z=distance/(1+j*.035);if(z>score){score=z;best=h;}});selected.push(best||selected[0]);}extracted=selected.sort(function(a,b){return lum(a)-lum(b);});

        frozenFrame=document.createElement('canvas');frozenFrame.width=640;frozenFrame.height=360;
        frozenFrame.getContext('2d',{alpha:false}).drawImage(im,0,0,640,360);
        photoKey='';photoCache=null;
        s.width=s.height=0;
        capturedAt=Date.now();colors=getColors(latest);rebuildPhoto();fadeStart=performance.now();status(photo?'Twitch processed bitmap frozen':'Twitch palette frozen ('+Math.min(settings.count,extracted.length)+' colours)');console.log('[IRL Privacy] Original CDN URL (diagnostic only):',sourceURL);
      }catch(e){extracted=null;tiny=null;frozenFrame=null;photo=null;photoCache=null;transitionFrom=null;fadeStart=null;capturedAt=null;colors=getColors(latest);status('Environmental fallback: '+e.message);}
      finally{finish();}
    };
    sourceURL='https://static-cdn.jtvnw.net/previews-ttv/live_user_'+name+'-640x360.jpg?probe='+Date.now();im.src=sourceURL;
  }
  function update(v){
    latest=v;
    settings={mode:choose(v.privacyEffect,['ambient','mosaic','frost','particles','waves','bokeh','solid','pixel','blur'],'ambient'),palette:choose(v.privacyPalette,['auto','fixed','environment'],'auto'),lighting:choose(v.privacyLighting,['auto','day','dawn','night'],'auto'),weather:choose(v.privacyWeather,['neutral','clear','cloudy','rain','fog','snow'],'neutral'),brightness:clamp(v.privacyBrightness,60,150,100),speed:clamp(v.privacySpeed,0,100,20),intensity:clamp(v.privacyIntensity,0,100,50),tile:clamp(v.privacyTile,12,96,32),motion:choose(v.privacyMotion,['organic','drift','static'],'organic')};
    settings.policy=renderingPolicy(v.privacyRendering,role==='production'&&fixedScene==='privacy',localRenderingOverride);
    settings.compatibility=settings.policy.effective;
    if(settings.mode==='ambient')settings.intensity=clamp(v.privacyAmbientStrength,0,100,50);
    if(settings.mode==='mosaic')settings.intensity=clamp(v.privacyMosaicStrength,0,100,50);
    settings.treatment=choose(v.privacyTreatment,['natural','premium','warm','cool','mono'],'natural');
    settings.count=Math.round(clamp(v.privacyColors,5,24,12));
    settings.detail=settings.mode==='pixel'?pixelWidth(v.privacyPixelStrength):Math.round(clamp(v.privacyPhotoWidth,8,640,200));
    settings.blur=blurRadius(v.privacyBlurStrength);
    settings.particles=[true,1,'true','1','on'].includes(v.privacyParticles);
    settings.solid=/^#[0-9a-f]{6}$/i.test(v.privacySolidColor)?v.privacySolidColor:'#171717';
    const spatial=['pixel','blur'].includes(settings.mode);
    if(settings.mode==='blur')settings.mode='frost';
    const name=normalizeTwitch(v.privacyTwitch);
    if(attempted&&(name!==capturedName||simulated('simThumbnail')!==lastSimThumbnail))discardCapture();
    lastSimThumbnail=simulated('simThumbnail');
    if(settings.palette==='fixed')status('Fixed Ambient palette');
    else if(settings.palette==='environment')status('Environmental palette selected');
    else if(!name)status('Environmental fallback: no valid Twitch channel');
    else if(extracted)status('Twitch palette frozen ('+Math.min(settings.count,extracted.length)+' colours)');
    colors=getColors(v);rebuildPhoto();if(photo)status('Twitch processed bitmap frozen');
    if(!suspended&&!attempted&&settings.mode!=='solid'&&settings.palette==='auto'&&/^[a-z0-9_]{1,25}$/.test(name))capture(name);
    renderBackground();
  }
  return {update,lifecycle,refresh,health,stop(){alive=false;cancelAnimationFrame(raf);discardCapture();removeCSS();if(cssStyle)cssStyle.remove();c.remove();}};
}
// A hidden/visible pair is required; duplicate active events never trigger another capture.
let obsActive=null, obsVisible=null, hostVisible=true;
function updatePrivacyActivation(reason){
  if(!privacyState)return;
  const active=!document.hidden&&obsActive!==false&&obsVisible!==false&&hostVisible;
  privacyState.lifecycle(active,reason);
}
document.addEventListener('visibilitychange',()=>updatePrivacyActivation('document visibility'));
window.addEventListener('pagehide',()=>{hostVisible=false;updatePrivacyActivation('pagehide');});
window.addEventListener('pageshow',()=>{hostVisible=true;updatePrivacyActivation('pageshow');});
window.addEventListener('obsSourceActiveChanged',e=>{
  if(typeof e.detail?.active==='boolean')obsActive=e.detail.active;
  updatePrivacyActivation('OBS active '+obsActive);
});
window.addEventListener('obsSourceVisibleChanged',e=>{
  if(typeof e.detail?.visible==='boolean')obsVisible=e.detail.visible;
  updatePrivacyActivation('OBS visible '+obsVisible);
});
window.addEventListener('message',e=>{
  if(e.origin!=='https://cliffcreates.github.io'||e.source!==window.parent||e.data?.type!=='IRLPrivacyVisibility'||typeof e.data.visible!=='boolean')return;
  hostVisible=e.data.visible;updatePrivacyActivation('TVU wrapper visibility '+hostVisible);
});
function syncPrivacy(fields){
  const v=effective(fields);
  if(v.sceneProfile!=='privacy'){if(role==='production'&&fixedScene==='privacy'){ensurePrivacyShield();return;}stopPrivacy();return;}
  const shield=ensurePrivacyShield();
  try{if(!privacyState){privacyState=makePrivacy(shield);updatePrivacyActivation('initial visibility');}privacyState.update(v);
    if(!privacyWatchdog)privacyWatchdog=setInterval(()=>{try{ensurePrivacyShield();privacyState?.health();}catch(e){console.warn('[IRL Privacy] Watchdog',e);}},2000);
  }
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
    startupMark('assets');
    const stamp=await settle(id);
    if(id!==revision)return;
    if(stamp===null)throw Error('Layout not stable');
    stableStamp=stamp;
    canvas.style.visibility='visible';
    void getComputedStyle(canvas).opacity;
    canvas.classList.add('is-visible');
    startupMark('titles');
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
  const json = JSON.stringify({schemaVersion:1, widgetVersion:'1.7.8.8', exportedAt:new Date().toISOString(), settings:snapshot()},null,2);
  console.log('[IRL Title] SETTINGS EXPORT\n'+json);
  try {
    const url=URL.createObjectURL(new Blob([json],{type:'application/json'}));
    const link=document.createElement('a'); link.href=url; link.download='IRL_Title_Settings.json';
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  } catch(error) { console.warn('[IRL Title] Copy JSON from console.',error); }
}
async function importSettings() {
  if(importing||recoveryBusy||publishing)throw Error('Settings operation already running');
  importing=true;
  try{
  const status=await SE_API.getOverlayStatus();
  if(role!=='master' || !status.isEditorMode||!contextReady||editorSync||publishing) throw Error('Import requires a settled master editor');
  const importEpoch=epoch;
  const parsed=JSON.parse(String(rawFields.settingsJson || ''));
  const source=parsed && own(parsed,'settings') ? parsed.settings : parsed;
  if(parsed && own(parsed,'schemaVersion') && parsed.schemaVersion!==1) throw Error('Unsupported settings schema');
  if(!source || typeof source!=='object' || Array.isArray(source)) throw Error('Expected a settings object');
  const changes=[];
  for(const k of settingsKeys) {
    if(k==='widgetName' || !own(source,k)) continue;
    let v=source[k]; const expected=defaults[k];
    if(k==='seasonUrl'||/GraphicUrl$/.test(k)) {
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
  await backupSnapshot('Before import',snapshot());
  if(importEpoch!==epoch)throw Error('Fields changed during backup; retry import');
  console.log('[IRL Title] PRE-IMPORT BACKUP\n'+JSON.stringify(snapshot(),null,2));
  // Batch field changes without reloading between individual fields.
  invalidateBuffers();
  for(const [k,v] of changes) SE_API.setField(k,v,false);
  SE_API.setField('settingsJson','',true);
  console.log('[IRL Title] Import requested. Verify fields, then click Save.');
  }finally{importing=false;}
}
// Shared configuration: master writes only on explicit editor button.
const STORE_KEY = 'IRLTitleConfigV173Test';
let configSource='editor';


const diagnosticKeys = ['debug','debugScale','testBackground','testBackgroundColor'];
const sharedKeys = settingsKeys.filter(k => !['widgetName','sceneProfile'].includes(k));
const requiredKeys = sharedKeys.filter(k => !diagnosticKeys.includes(k) && !k.startsWith('privacy')&&!/^(starting|ending|brb)Graphic/.test(k)&&!['seasonMode','seasonExternalUrl','fontFailure'].includes(k));
let role = 'master', fixedScene = 'starting';
let viewportMode='native', viewportPercent=38, startupAt=performance.now(), startupMarks={}, viewportOriginal=null;
function startupMark(key){if(startupMarks[key]===undefined){startupMarks[key]=Math.round(performance.now()-startupAt);console.log('[IRL Startup]',key,startupMarks[key]+'ms');}}
function viewportPolicy(mode){return ['native','fit','fill','tvu','manual'].includes(mode)?mode:'fit';}
function screenFitGeometry(w,h,sw,sh,vw,vh,mode,percent){
  if(!(w>0&&h>0))return null;
  if(mode==='manual'){
    const k=Math.max(0.1,Math.min(1,percent/100));
    return {width:1920*k,height:1080*k,left:0,top:0};
  }
  // iOS can report portrait screen dimensions in a landscape embedded page.
  if((w>=h)!==(sw>=sh)){const t=sw;sw=sh;sh=t;}
  const W=Math.min(w,sw>0?sw:w,vw>0?vw:w);
  const H=Math.min(h,sh>0?sh:h,vh>0?vh:h);
  const k=Math.min(W/1920,H/1080);
  // The host already positions the 16:9 video surface: do not center inside the oversized web viewport.
  return {width:1920*k,height:1080*k,left:0,top:0};
}
function viewportStatus(){
  const el=document.getElementById('titleCanvas'), r=el?.getBoundingClientRect(), vv=window.visualViewport;
  const size=(w,h)=>Math.round(w||0)+'x'+Math.round(h||0);
  return 'Viewport: '+viewportMode+' | window '+size(innerWidth,innerHeight)+' | SVG '+size(r?.width,r?.height)+' | screen '+size(screen.width,screen.height)+' | visual '+size(vv?.width,vv?.height)+' | DPR '+(window.devicePixelRatio||1);
}
function viewportGeometry(w,h,mode){
  if(!(w>0&&h>0))return null;
  const k=(mode==='fill'?Math.max:Math.min)(w/1920,h/1080);
  return {width:1920*k,height:1080*k,left:(w-1920*k)/2,top:(h-1080*k)/2};
}
function applyViewport(){
  const el=document.getElementById('titleCanvas');if(!el)return;
  const mode=role==='production'&&fixedScene==='privacy'?viewportMode:'native';
  if(mode==='native'){
    if(viewportOriginal){for(const [key,value,priority] of viewportOriginal){if(value)el.style.setProperty(key,value,priority);else el.style.removeProperty(key);}viewportOriginal=null;}
    return;
  }
  if(!viewportOriginal)viewportOriginal=['position','width','height','left','top','right','bottom','transform','max-width','max-height'].map(k=>[k,el.style.getPropertyValue(k),el.style.getPropertyPriority(k)]);
  const vv=window.visualViewport;
  const g=['tvu','manual'].includes(mode)
    ? screenFitGeometry(window.innerWidth,window.innerHeight,window.screen.width,window.screen.height,vv?.width,vv?.height,mode,viewportPercent)
    : viewportGeometry(window.innerWidth,window.innerHeight,mode);
  if(!g)return;
  for(const [k,v] of Object.entries({position:'fixed',width:g.width+'px',height:g.height+'px',left:g.left+'px',top:g.top+'px',right:'auto',bottom:'auto',transform:'none','max-width':'none','max-height':'none'}))el.style.setProperty(k,v,'important');
  el.setAttribute('viewBox','0 0 1920 1080');
  el.setAttribute('preserveAspectRatio','xMidYMid meet');
}
window.addEventListener('resize',applyViewport);
window.addEventListener('orientationchange',applyViewport);
window.visualViewport?.addEventListener('resize',applyViewport);
let localRenderingOverride='static';
function renderingPolicy(requested,receiver,override){
  const master=['auto','lightweight','static','full'].includes(requested)?requested:'auto';
  const local=['inherit','static','lightweight'].includes(override)?override:'static';
  return {requested:master,local:receiver?local:'inherit',effective:receiver&&local!=='inherit'?local:master};
}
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
  if(role !== 'master' || publishing || recoveryBusy || importing) return;
  if(!contextReady||editorSync)throw Error('Contextual fields are synchronising; wait for field reload before publishing');
  publishing = true;
  try {
    const status = await SE_API.getOverlayStatus();
    if(role !== 'master' || !status.isEditorMode) throw Error('Publish only from master editor');
    const publishEpoch=epoch;
    const previous=await bounded(SE_API.store.get(STORE_KEY),'Read previous publication');
    if(previous){if(!validRecord(previous))throw Error('Previous publication is invalid; publish stopped');await backupSnapshot('Previous publication',{...defaults,...previous.settings,sceneProfile:snapshot().sceneProfile});}
    if(publishEpoch!==epoch)throw Error('Fields changed during backup; retry publish');
    const record = {schemaVersion:1, widgetVersion:'1.7.8.8',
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
    if(simulated('simStore'))throw Error('Simulated shared store outage');
    const record=await bounded(SE_API.store.get(STORE_KEY),'Shared settings');
    if(id!==epoch || role==='master') return;
    if(!validRecord(record)) throw Error('No valid published configuration; waiting for master');
    startupMark('config');configSource='shared store';lastPublication=record;lastPublicationChannel=currentChannel;
    // Old V1.4/1.4.1 records did not publish diagnostics. Default to transparent.
    const fields={...defaults,...record.settings,sceneProfile:fixedScene};
    const sig=signature(fields);
    if(sig!==requestedSignature){
      console.log('[IRL Title] Received relevant configuration:',fixedScene,record.publishedAt);
      requestRender(fields);
    }
  } catch(error) {
    if(id===epoch){
      report(error);
      if(lastPublication&&lastPublicationChannel===currentChannel){
        configSource='last published memory';
        requestRender({...defaults,...lastPublication.settings,sceneProfile:fixedScene});
      }else{
        configSource='emergency defaults';
        requestRender({...defaults,sceneProfile:fixedScene,debug:!!rawFields.debug,debugScale:rawFields.debugScale??defaults.debugScale,testBackground:false});
      }
    }
  }
  finally {
    reading=false;
    if(readAgain) {readAgain=false;refreshShared();}
  }
}

/* Native contextual fields POC. Persisted owner tags prevent cross-profile writes. */
const editorMap={editorMainTitle:'MainTitle',editorSubtitle:'Subtitle',editorOffset:'Offset',editorShowLive:'LiveShow',editorSubtitleMode:'SubtitleMode',editorAlignment:'Align',editorMargin:'Margin',editorShowMain:'MainShow',editorShowSub:'SubShow',editorShowGraphic:'SeasonShow',editorGraphicMode:'GraphicMode',editorGraphicUrl:'GraphicUrl',editorGraphicExternalUrl:'GraphicExternalUrl',editorGraphicWidth:'GraphicWidth',editorGraphicHeight:'GraphicHeight',editorGraphicScale:'GraphicScale',editorGraphicGap:'GraphicGap',editorGraphicX:'GraphicX',editorGraphicRotation:'GraphicRotation',editorGraphicOpacity:'GraphicOpacity',editorGraphicLayer:'GraphicLayer',editorGraphicAspect:'GraphicAspect'};
function canonicalKey(scene,suffix){
  if(scene==='starting'&&suffix==='MainTitle')return 'mainTitle';
  if(scene==='starting'&&suffix==='LiveShow')return 'liveShow';
  if(scene==='starting'&&suffix==='Margin')return 'bottomMargin';
  if(scene==='starting'&&suffix==='MainShow')return 'mainShow';
  if(scene==='starting'&&suffix==='SubShow')return 'subShow';
  if(scene==='starting'&&suffix==='SeasonShow')return 'seasonShow';
  return scene+suffix;
}
function normalizeEditorValue(key,value){
  if(key==='editorGraphicUrl'){
    if(typeof value==='string'||Array.isArray(value)||(value&&typeof value.url==='string'))return value;
    return '';
  }
  if(key==='editorGraphicMode')return ['shared','custom','url','emote','none'].includes(value)?value:'shared';
  if(key==='editorGraphicLayer')return value==='behind'?'behind':'front';
  if(key==='editorGraphicAspect')return [true,1,'true','1','on'].includes(value);
  const limits={editorGraphicWidth:[1,1920],editorGraphicHeight:[1,1080],editorGraphicScale:[10,300],editorGraphicGap:[-500,500],editorGraphicX:[-960,960],editorGraphicRotation:[-180,180],editorGraphicOpacity:[0,100]};
  if(limits[key]){const n=Number(value),[lo,hi]=limits[key];if(value===''||!Number.isFinite(n))throw Error('Invalid '+key);return Math.max(lo,Math.min(hi,n));}
  if(key==='editorOffset'||key==='editorMargin'){
    const n=Number(value);if(value===''||!Number.isFinite(n))throw Error('Invalid offset');
    return key==='editorMargin'?Math.max(0,Math.min(600,n)):Math.max(-540,Math.min(540,n));
  }
  if(key.startsWith('editorShow'))return [true,1,'true','1','on'].includes(value);
  return String(value??'');
}

const sceneEditors=Object.fromEntries(Object.entries(editorMap).filter(([k])=>!k.startsWith('editorGraphic')));
const mediaEditors=Object.fromEntries(Object.entries(editorMap).filter(([k])=>k.startsWith('editorGraphic')));
function mediaKey(target,suffix){return target==='shared'?'season'+suffix.slice(7):target+suffix;}
function effectKey(effect){return {frost:'privacyBlurStrength',blur:'privacyBlurStrength',pixel:'privacyPixelStrength',ambient:'privacyAmbientStrength',mosaic:'privacyMosaicStrength',particles:'privacyIntensity',waves:'privacyIntensity',bokeh:'privacyIntensity'}[effect];}
function contextualPlan(fields){
  const scene=validScene(fields.sceneProfile)?fields.sceneProfile:'starting';
  const target=fields.editorMediaTarget==='shared'?'shared':scene;
  const effect=fields.privacyEffect||defaults.privacyEffect;
  const fresh=fields.editorSchema!=='4';
  const merged={...defaults,...fields}, writes=[];
  // Preserve V1.7.7 animation intensity on first migration.
  if(fields.editorSchema==='3'){
    for(const k of ['privacyAmbientStrength','privacyMosaicStrength']){
      if(own(fields,'privacyIntensity')&&Number.isFinite(Number(fields.privacyIntensity))){
        const value=Math.max(0,Math.min(100,Number(fields.privacyIntensity)));
        if(!own(fields,k)||fields[k]===50){merged[k]=value;if(fields[k]!==value)writes.push([k,value]);}
      }
    }
  }
  function set(k,v){if(JSON.stringify(merged[k])!==JSON.stringify(v)){merged[k]=v;writes.push([k,v]);}}
  function sync(map,owner,next,keyFor,valid){
    const complete=Object.keys(map).every(k=>own(fields,k));
    if(!fresh&&valid(owner)&&complete){
      for(const [key,suffix] of Object.entries(map)){
        let value=normalizeEditorValue(key,fields[key]);
        // Shared graphics cannot inherit themselves.
        if(key==='editorGraphicMode'&&owner==='shared'&&value==='shared'){value='custom';if(next==='shared')set(key,value);}
        set(keyFor(owner,suffix),value);
      }
    }
    if(fresh||owner!==next||!complete){
      for(const [key,suffix] of Object.entries(map))set(key,merged[keyFor(next,suffix)]);
    }
  }
  sync(sceneEditors,fields.editorLoadedScene,scene,canonicalKey,validScene);
  sync(mediaEditors,fields.editorMediaOwner,target,mediaKey,v=>v==='shared'||validScene(v));
  const oldEffectKey=effectKey(fields.editorEffectOwner),newEffectKey=effectKey(effect);
  if(!fresh&&oldEffectKey&&own(fields,'editorEffectStrength')){
    const n=Number(fields.editorEffectStrength);
    if(fields.editorEffectStrength!==''&&Number.isFinite(n))set(oldEffectKey,Math.max(0,Math.min(100,n)));
  }
  if(fresh||fields.editorEffectOwner!==effect||!own(fields,'editorEffectStrength'))set('editorEffectStrength',newEffectKey?merged[newEffectKey]:0);
  set('editorLoadedScene',scene);set('editorMediaOwner',target);set('editorEffectOwner',effect);set('editorSchema','4');
  return {merged,writes,scene};
}
let editorSync=false;
let contextReady=false;
async function contextualize(fields,id){
  try{
    const status=await SE_API.getOverlayStatus();
    if(id!==epoch||role!=='master')return;
    if(!status||!status.isEditorMode||!own(fields,'editorLoadedScene')){
      contextReady=true;requestRender(fields);return;
    }
    const plan=contextualPlan(fields);
    // Render resolved values, never stale editing-buffer values from another scene.
    rawFields=plan.merged;requestRender(plan.merged);
    if(!plan.writes.length){
      contextReady=true;
      if(fields.pendingRestoreCheck){
        try{
          const check=JSON.parse(fields.pendingRestoreCheck);
          const bad=Object.keys(check.values).filter(k=>canonicalJSON(plan.merged[k])!==canonicalJSON(check.values[k]));
          if(bad.length)console.warn('[IRL Recovery] Field verification mismatch',bad);
          else console.log('[IRL Recovery] RESTORE VERIFIED',check.description,'— Save to persist; Publish to distribute');
          SE_API.setField('pendingRestoreCheck','',false);
        }catch(e){console.warn('[IRL Recovery] Verification unavailable',e);}
      }
      return;
    }
    editorSync=true;
    // Same batching mechanism as the verified import flow.
    // The final write triggers field refresh.
    for(let i=0;i<plan.writes.length;i++){
      const [key,value]=plan.writes[i];
      SE_API.setField(key,value,i===plan.writes.length-1);
    }
    console.log('[IRL Context] Sync requested',plan.scene,plan.writes.map(x=>x[0]));
  }catch(e){console.error('[IRL Context] Sync failed',e);requestRender(fields);}
  finally{if(id===epoch)editorSync=false;}
}

let catalogueChannel='';
function loadWidget(fields,channel) {
  startupAt=performance.now();startupMarks={};startupMark('widget');
  const cid=String(channel?.id||channel?._id||'');
  if(/^[a-f0-9]{24}$/i.test(cid))catalogueChannel=cid;
  currentChannel=cid;if(lastPublicationChannel!==currentChannel)lastPublication=null;
  fields=fields||{};
  contextReady=false;
  rawFields=JSON.parse(JSON.stringify(fields));
  simulations=Object.fromEntries(['simStore','simWebFont','simEmbeddedFont','simThumbnail','simGraphic'].map(k=>[k,fields[k]]));
  ++epoch;++revision;
  clearInterval(pollTimer);clearInterval(timer);clearTimeout(retryTimer);
  desired=null;rendering=false;stableStamp=null;requestedSignature='';
  role=fields.widgetRole==='production'?'production':'master';configSource=role==='master'?'editor':'connecting';
  fixedScene=validScene(fields.sceneProfile)?fields.sceneProfile:'starting';
  localRenderingOverride=['inherit','static','lightweight'].includes(fields.receiverRenderingOverride)?fields.receiverRenderingOverride:'static';
  viewportMode=viewportPolicy(fields.receiverViewportScaling);
  viewportPercent=Number(fields.receiverViewportPercent)||38;applyViewport();
  if(role==='production'&&fixedScene==='privacy')console.log('[IRL Privacy] Local rendering override:',localRenderingOverride);
  if(fixedScene==='privacy'){
    ensurePrivacyShield();startupMark('opaque');
    if(role==='production'&&privacyState){privacyState.stop();privacyState=null;}
  }else stopPrivacy();
  if(role==='master'){contextualize(fields,epoch);return;}
  hideNow();
  refreshShared();
  pollTimer=setInterval(refreshShared,15000);
}

const RECOVERY_KEY=STORE_KEY+'Recovery';
const privacyReset={"privacyRendering":"auto","privacyEffect":"frost","privacyPalette":"auto","privacyBlurStrength":32,"privacyPixelStrength":65,"privacyPhotoWidth":200,"privacyPhotoRadius":50,"privacyBrightness":85,"privacyLighting":"auto","privacyTreatment":"natural","privacyWeather":"neutral","privacyColors":10,"privacySpeed":20,"privacyIntensity":50,"privacyAmbientStrength":50,"privacyMosaicStrength":50,"privacyTile":56,"privacyMotion":"organic","privacyParticles":false,"privacySolidColor":"#171717"};
const retainedAccount=['privacyTwitch','location','showDate','zoneMode','manualZone','dateFormat','dateLocale','separator'];
let recoveryBusy=false,importing=false;
function invalidateBuffers(){
  for(const k of ['editorSchema','editorLoadedScene','editorMediaOwner','editorEffectOwner'])SE_API.setField(k,'',false);
}
// Independent slots avoid growing a single recovery object.
const slotKey=i=>'IRLTitleTestBackup'+i;
function canonicalJSON(v){
  if(v===null||typeof v!=='object')return JSON.stringify(v);
  if(Array.isArray(v))return '['+v.map(canonicalJSON).join(',')+']';
  return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonicalJSON(v[k])).join(',')+'}';
}
async function historyRead(){
  const slots=await Promise.all(Array.from({length:5},(_,i)=>bounded(SE_API.store.get(slotKey(i)),'Read recovery slot '+i)));
  return slots.map((entry,slot)=>({entry,slot})).filter(({entry})=>entry&&entry.id&&entry.settings&&typeof entry.settings==='object').map(({entry,slot})=>({...entry,slot})).sort((a,b)=>b.at.localeCompare(a.at)||b.id.localeCompare(a.id));
}
async function backupSnapshot(reason,settings){
  const entries=await historyRead();
  const used=new Set(entries.map(e=>e.slot));
  const slot=entries.length<5?Array.from({length:5},(_,i)=>i).find(i=>!used.has(i)):entries[entries.length-1].slot;
  const entry={id:Date.now()+'-'+Math.random().toString(36).slice(2),at:new Date().toISOString(),reason,settings:JSON.parse(JSON.stringify(settings))};
  const key=slotKey(slot);
  console.log('[IRL Recovery] Writing',key,'JSON bytes',new TextEncoder().encode(JSON.stringify(entry)).length);
  await Promise.resolve(SE_API.store.set(key,entry));
  for(let i=0;i<8;i++){
    await delay(750);
    const verified=await bounded(SE_API.store.get(key),'Verify recovery slot');
    if(verified&&verified.id===entry.id){
      if(canonicalJSON(verified.settings)===canonicalJSON(entry.settings)){
        console.log('[IRL Recovery] BACKUP VERIFIED',entry.at,reason);return entry;
      }
      console.warn('[IRL Recovery] Snapshot content mismatch',key);
    }else console.log('[IRL Recovery] Awaiting slot',key,'attempt',i+1,verified==null?'missing':'different ID');
  }
  throw Error('Recovery backup not verified; operation cancelled');
}
async function editorGuard(){
  const id=epoch,status=await SE_API.getOverlayStatus();
  if(id!==epoch||role!=='master'||!status||!status.isEditorMode||!contextReady||editorSync||publishing||importing)throw Error('Wait for contextual fields to settle');
  return id;
}
function applyCanonical(values,description='Settings reset'){
  invalidateBuffers();
  const changes=Object.entries(values).filter(([k])=>k!=='widgetName'&&settingsKeys.includes(k));
  contextReady=false;
  SE_API.setField('pendingRestoreCheck',JSON.stringify({description,values:Object.fromEntries(changes)}),false);
  for(const [k,v] of changes)SE_API.setField(k,v,false);
  SE_API.setField('confirmReset',false,true);
}
async function resetGroup(group){
  if(recoveryBusy||importing||publishing)throw Error('Settings operation already running');
  const id=await editorGuard();
  let values={};
  if(group==='privacy')values={...privacyReset};
  else{
    const target=rawFields.editorMediaTarget==='shared'?'shared':rawFields.sceneProfile;
    if(!validScene(target)&&target!=='shared')throw Error('Invalid graphic target');
    for(const [k,v] of Object.entries(graphicTransforms))values[mediaKey(target,'Graphic'+k)]=v;
  }
  if(id!==epoch)return;
  console.log('[IRL Title] PRE-RESET BACKUP',JSON.stringify(snapshot(),null,2));
  applyCanonical(values);
}
async function recoveryAction(action){
  if(recoveryBusy||importing||publishing)throw Error('Settings operation already running');
  recoveryBusy=true;
  try{
    const id=await editorGuard();
    if(action==='list'){
      const history=await historyRead();
      console.log('[IRL Recovery] Available backups ('+history.length+'/5)');console.table(history.map(({at,reason},i)=>({Backup:i+1,Date:new Date(at).toLocaleString(),Reason:reason})));return;
    }
    if(action==='restore'||action==='undoReset'){
      const history=await historyRead();
      const idx=Math.max(1,Math.min(5,Math.floor(Number(rawFields.recoveryIndex)||1)))-1;
      const entry=action==='undoReset'?history.find(e=>['Before global reset','Before factory reset'].includes(e.reason)):history[idx];
      if(!entry)throw Error(action==='undoReset'?'No pre-reset backup remains in the five-snapshot history':'No recovery snapshot at selected position');
      await backupSnapshot('Before recovery restore',snapshot());
      if(id!==epoch)throw Error('Fields changed during recovery; retry');
      applyCanonical({...defaults,...entry.settings},'Restore '+entry.reason);return;
    }
    if(![true,1,'true','1','on'].includes(rawFields.confirmReset)){console.warn('[IRL Recovery] Enable reset first. No settings changed.');return;}
    const before=snapshot();
    await backupSnapshot(action==='factory'?'Before factory reset':'Before global reset',before);
    if(id!==epoch)throw Error('Fields changed during backup; retry reset');
    const values={...defaults,...privacyReset};
    if(action==='global')for(const k of retainedAccount)values[k]=before[k];
    applyCanonical(values,action==='factory'?'Factory reset':'Global reset');
  }finally{recoveryBusy=false;}
}
window.addEventListener('onEventReceived',e=>{
  const detail=e.detail||{},event=detail.event||{};
  if(detail.listener==='kvstore:update') {
    if(event.data && event.data.key==='customWidget.'+STORE_KEY) refreshShared();
    return;
  }
  if(!rawFields) return;
  if(detail.listener!=='widget-button' && event.listener!=='widget-button') return;
  if(event.field==='resetOutageSimulation'){
    SE_API.getOverlayStatus().then(status=>{if(!status?.isEditorMode)return;const keys=['simStore','simWebFont','simEmbeddedFont','simThumbnail','simGraphic'];keys.forEach((k,i)=>SE_API.setField(k,false,i===keys.length-1));}).catch(report);return;
  }
  if(role!=='master')return;
  if(event.field==='refreshPrivacyThumbnail'){
    if(privacyState)privacyState.refresh('manual master diagnostic');
    else console.warn('[IRL Privacy] Select Privacy mode in Scene selection first');
  }
  if(event.field==='browseEmotes'){
    // channel ID comes from the onWidgetLoad event, never embedded in public files.
    const url='https://cliffcreates.github.io/irl-title-overlay/releases/emotes-1.7.8.html'+(catalogueChannel?'?channel='+encodeURIComponent(catalogueChannel):'');
    console.log('[IRL Media] Browse emotes:',url);
    try{const popup=window.open(url,'_blank','noopener,noreferrer');if(!popup)console.log('[IRL Media] If no tab opened, use the console URL');}
    catch(e){console.warn('[IRL Media] Popup unavailable; use the console URL');}
  }
  if(event.field==='exportSettings') exportSettings();
  if(event.field==='importSettings') importSettings().catch(report);
  if(event.field==='publishSettings') publish().catch(report);
  if(event.field==='resetPrivacy')resetGroup('privacy').catch(report);
  if(event.field==='resetGraphic')resetGroup('graphic').catch(report);
  if(event.field==='resetGlobal')recoveryAction('global').catch(report);
  if(event.field==='resetFactory')recoveryAction('factory').catch(report);
  if(event.field==='undoReset')recoveryAction('undoReset').catch(report);
  if(event.field==='restoreRecovery')recoveryAction('restore').catch(report);
  if(event.field==='listRecovery')recoveryAction('list').catch(report);
});
window.IRLTitleEngine = Object.freeze({version:'1.7.8.8', load:loadWidget});
})();
