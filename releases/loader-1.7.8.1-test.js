/* IRL Title V1.7.8.1 — pinned remote release and direct embedded fallback */
(() => {
'use strict';
const URL_ENGINE='https://cliffcreates.github.io/irl-title-overlay/releases/engine-1.7.8.1-test.js';
const EMBEDDED="/* IRL Title Overlay V1.7.8.1 (Jost) */\n(() => {\n\"use strict\";\nif (window.IRLTitleEngine) return;\nconst defaults = {\n  \"seasonMode\":\"custom\",\n  \"seasonExternalUrl\":\"\",\n  \"privacyAmbientStrength\":50,\n  \"privacyMosaicStrength\":50,\n  \"privacyBlurStrength\":32,\n  \"startingGraphicMode\":\"shared\",\n  \"startingGraphicUrl\":\"\",\n  \"startingGraphicExternalUrl\":\"\",\n  \"startingGraphicWidth\":400,\n  \"startingGraphicHeight\":250,\n  \"startingGraphicScale\":100,\n  \"startingGraphicGap\":25,\n  \"startingGraphicX\":0,\n  \"startingGraphicRotation\":0,\n  \"startingGraphicOpacity\":100,\n  \"startingGraphicLayer\":\"front\",\n  \"startingGraphicAspect\":true,\n  \"endingGraphicMode\":\"shared\",\n  \"endingGraphicUrl\":\"\",\n  \"endingGraphicExternalUrl\":\"\",\n  \"endingGraphicWidth\":400,\n  \"endingGraphicHeight\":250,\n  \"endingGraphicScale\":100,\n  \"endingGraphicGap\":25,\n  \"endingGraphicX\":0,\n  \"endingGraphicRotation\":0,\n  \"endingGraphicOpacity\":100,\n  \"endingGraphicLayer\":\"front\",\n  \"endingGraphicAspect\":true,\n  \"brbGraphicMode\":\"shared\",\n  \"brbGraphicUrl\":\"\",\n  \"brbGraphicExternalUrl\":\"\",\n  \"brbGraphicWidth\":400,\n  \"brbGraphicHeight\":250,\n  \"brbGraphicScale\":100,\n  \"brbGraphicGap\":25,\n  \"brbGraphicX\":0,\n  \"brbGraphicRotation\":0,\n  \"brbGraphicOpacity\":100,\n  \"brbGraphicLayer\":\"front\",\n  \"brbGraphicAspect\":true,\n  \"privacyGraphicMode\":\"shared\",\n  \"privacyGraphicUrl\":\"\",\n  \"privacyGraphicExternalUrl\":\"\",\n  \"privacyGraphicWidth\":400,\n  \"privacyGraphicHeight\":250,\n  \"privacyGraphicScale\":100,\n  \"privacyGraphicGap\":25,\n  \"privacyGraphicX\":0,\n  \"privacyGraphicRotation\":0,\n  \"privacyGraphicOpacity\":100,\n  \"privacyGraphicLayer\":\"front\",\n  \"privacyGraphicAspect\":true,\n  \"privacyPixelStrength\":65,\n  \"privacyPhotoWidth\":200,\n  \"privacyPhotoRadius\":50,\n  \"privacyParticles\":false,\n  \"privacySolidColor\":\"#171717\",\n  \"privacyTreatment\":\"natural\",\n  \"privacyColors\":10,\n  \"privacyDetail\":12,\n  \"privacyBlur\":24,\n  \"privacyMainTitle\": \"PRIVACY\",\n  \"privacySubtitleMode\": \"custom\",\n  \"privacySubtitle\": \"BACK IN A BIT\",\n  \"privacyAlign\": \"center\",\n  \"privacyOffset\": 0,\n  \"privacyMargin\": 128,\n  \"privacyMainShow\": true,\n  \"privacySubShow\": true,\n  \"privacyLiveShow\": false,\n  \"privacySeasonShow\": false,\n  \"privacyEffect\": \"frost\",\n  \"privacyPalette\": \"auto\",\n  \"privacyTwitch\": \"\",\n  \"privacyLighting\": \"auto\",\n  \"privacyWeather\": \"neutral\",\n  \"privacyBrightness\": 85,\n  \"privacySpeed\": 20,\n  \"privacyIntensity\": 50,\n  \"privacyTile\": 56,\n  \"privacyMotion\": \"organic\",\n  \"widgetName\": \"IRL Title Overlay V1.7.8 (Jost)\",\n  \"mainShow\": true,\n  \"mainTitle\": \"Main Title\",\n  \"mainColor\": \"#ffffff\",\n  \"mainShadowColor\": \"#000000\",\n  \"mainSize\": 134,\n  \"mainShadowX\": 12,\n  \"mainShadowY\": 0,\n  \"subShow\": true,\n  \"subColor\": \"#ffffff\",\n  \"subShadowColor\": \"#000000\",\n  \"subSize\": 53,\n  \"subShadowX\": 6,\n  \"subShadowY\": 0,\n  \"location\": \"Auckland\",\n  \"showDate\": true,\n  \"zoneMode\": \"auto\",\n  \"manualZone\": \"Pacific/Auckland\",\n  \"dateFormat\": \"MMMM d, yyyy\",\n  \"dateLocale\": \"en-NZ\",\n  \"separator\": \" | \",\n  \"seasonShow\": false,\n  \"seasonUrl\": \"\",\n  \"seasonWidth\": 400,\n  \"seasonHeight\": 250,\n  \"seasonScale\": 100,\n  \"seasonGap\": 25,\n  \"seasonX\": 0,\n  \"seasonRotation\": 0,\n  \"seasonOpacity\": 100,\n  \"seasonLayer\": \"front\",\n  \"seasonAspect\": true,\n  \"liveShow\": true,\n  \"liveText\": \"LIVE\",\n  \"liveColor\": \"#ffffff\",\n  \"liveBg\": \"#dc2e2e\",\n  \"liveSize\": 104,\n  \"livePadX\": 32,\n  \"livePadY\": 34,\n  \"liveRadius\": 0,\n  \"liveTop\": 48,\n  \"uppercase\": true,\n  \"bottomMargin\": 128,\n  \"titleGap\": 34,\n  \"debug\": false,\n  \"testBackground\": false,\n  \"testBackgroundColor\": \"#171717\",\n  \"fontUrl\": \"https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,900;1,900&display=swap\",\n  \"fontFamily\": \"Jost\",\n  \"liveFontFamily\": \"Jost\",\n  \"fontWeight\": 900,\n  \"liveFontWeight\": 900,\n  \"sceneProfile\": \"starting\",\n  \"startingSubtitleMode\": \"location-date\",\n  \"startingSubtitle\": \"\",\n  \"startingAlign\": \"bottom\",\n  \"startingOffset\": 4,\n  \"endingMainTitle\": \"UNTIL NEXT TIME\",\n  \"endingSubtitleMode\": \"custom\",\n  \"endingSubtitle\": \"THANKS FROM @CLIFFCREATES\",\n  \"endingAlign\": \"center\",\n  \"endingOffset\": 0,\n  \"endingMargin\": 128,\n  \"endingMainShow\": true,\n  \"endingSubShow\": true,\n  \"endingLiveShow\": false,\n  \"endingSeasonShow\": false,\n  \"brbMainTitle\": \"BE RIGHT BACK\",\n  \"brbSubtitleMode\": \"custom\",\n  \"brbSubtitle\": \"CONNECTION LOST\",\n  \"brbAlign\": \"center\",\n  \"brbOffset\": 175,\n  \"brbMargin\": 180,\n  \"brbMainShow\": true,\n  \"brbSubShow\": true,\n  \"brbLiveShow\": false,\n  \"brbSeasonShow\": false\n};\nconst $ = id => document.getElementById(id);\nlet cfg = {...defaults}, timer, revision = 0, imageSize = null, zoneStatus = '', fontStatus = 'fallback', fontLink, fontPromise, fontHref;\nconst cities = {\n  auckland:'Pacific/Auckland', wellington:'Pacific/Auckland', christchurch:'Pacific/Auckland', queenstown:'Pacific/Auckland', dunedin:'Pacific/Auckland', hamilton:'Pacific/Auckland', tauranga:'Pacific/Auckland', 'new zealand':'Pacific/Auckland',\n  seoul:'Asia/Seoul', busan:'Asia/Seoul', incheon:'Asia/Seoul', jeju:'Asia/Seoul', 'south korea':'Asia/Seoul', tokyo:'Asia/Tokyo', osaka:'Asia/Tokyo', kyoto:'Asia/Tokyo', sapporo:'Asia/Tokyo', japan:'Asia/Tokyo', sydney:'Australia/Sydney', melbourne:'Australia/Melbourne', brisbane:'Australia/Brisbane', perth:'Australia/Perth', adelaide:'Australia/Adelaide', singapore:'Asia/Singapore', 'hong kong':'Asia/Hong_Kong', taipei:'Asia/Taipei', bangkok:'Asia/Bangkok', london:'Europe/London', paris:'Europe/Paris', 'new york':'America/New_York', 'los angeles':'America/Los_Angeles', vancouver:'America/Vancouver', toronto:'America/Toronto'\n};\nconst str = k => String(cfg[k] ?? defaults[k] ?? '');\nconst num = k => { const x = Number(cfg[k]); return Number.isFinite(x) && cfg[k] !== '' && cfg[k] != null ? x : defaults[k]; };\nconst yes = k => cfg[k] === true || cfg[k] === 'true' || cfg[k] === 1 || cfg[k] === '1' || cfg[k] === 'on';\nconst upper = s => yes('uppercase') ? s.toUpperCase() : s;\nconst attr = (el, o) => Object.entries(o).forEach(([k,v]) => el.setAttribute(k,String(v)));\nconst move = (el,x,y) => attr(el,{transform:`translate(${x} ${y})`});\nconst show = (el,b) => attr(el,{display:b?'inline':'none'});\nconst box = el => el.getBBox();\nconst measure = document.createElement('canvas').getContext('2d');\n// Inline spacing markers: [8], [-5], [2.5].\nconst spacingPattern = /\\[([+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+))\\]/g;\nfunction renderText(el, text) {\n  el.textContent = '';\n  const parts = text.split(spacingPattern);\n  if (parts.length === 1) { el.textContent = text; return; }\n  let dx = 0;\n  for (let i = 0; i < parts.length; i++) {\n    if (i % 2) {\n      dx += Math.max(-1920, Math.min(1920, Number(parts[i])));\n      continue;\n    }\n    if (!parts[i]) continue;\n    const span = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');\n    span.textContent = parts[i];\n    if (dx) span.setAttribute('dx', String(dx));\n    el.appendChild(span);\n    dx = 0;\n  }\n}\nfunction ink(el) {\n  const s = getComputedStyle(el);\n  if (!measure) return box(el);\n  measure.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;\n  measure.textAlign = 'left';\n  measure.textBaseline = 'alphabetic';\n  const spans = el.querySelectorAll('tspan');\n  const runs = spans.length ? Array.from(spans) : [el];\n  let bounds = null;\n  for (const run of runs) {\n    if (!run.textContent.trim()) continue;\n    const m = measure.measureText(run.textContent);\n    const a = m.actualBoundingBoxAscent, b = m.actualBoundingBoxDescent;\n    const l = m.actualBoundingBoxLeft, r = m.actualBoundingBoxRight;\n    if (![a,b,l,r].every(Number.isFinite)) return box(el);\n    if (a+b<=0 || l+r<=0) continue;\n    let pos;\n    try { pos = run.getStartPositionOfChar(0); }\n    catch (_) { return box(el); }\n    const rect = {x:pos.x-l,y:pos.y-a,width:l+r,height:a+b};\n    bounds = bounds ? union(bounds,rect) : rect;\n  }\n  return bounds || box(el);\n}\nfunction union(a,b) {\n  const x=Math.min(a.x,b.x),y=Math.min(a.y,b.y);\n  return {x,y,width:Math.max(a.x+a.width,b.x+b.width)-x,height:Math.max(a.y+a.height,b.y+b.height)-y};\n}\nfunction locale() { try { return Intl.getCanonicalLocales(str('dateLocale'))[0] || 'en-NZ'; } catch (_) { return 'en-NZ'; } }\nfunction timezone() {\n  let z;\n  if(str('zoneMode')==='manual') z=str('manualZone').trim();\n  else if(str('zoneMode')==='auto') {\n    const key=str('location').replace(spacingPattern,' ').replace(/\\s+/g,' ').trim().toLowerCase();\n    const joined=str('location').replace(spacingPattern,'').trim().toLowerCase();\n    z=cities[key] || cities[key.split(',')[0].trim()] || cities[joined] || cities[joined.split(',')[0].trim()];\n  }\n  if(z) { try { new Intl.DateTimeFormat('en',{timeZone:z}); zoneStatus=z; return z; } catch (_) {} }\n  zoneStatus=(Intl.DateTimeFormat().resolvedOptions().timeZone || 'device') + (str('zoneMode')==='device'?'':' (fallback)');\n  return undefined;\n}\nfunction formattedDate(date, pattern, zone, lang) {\n  const part = (key,style) => new Intl.DateTimeFormat(lang,{timeZone:zone,[key]:style}).format(date);\n  const numeric = (key,style) => new Intl.DateTimeFormat('en',{timeZone:zone,calendar:'gregory',numberingSystem:'latn',[key]:style}).format(date);\n  const map={yyyy:()=>numeric('year','numeric'), yy:()=>numeric('year','2-digit'), MMMM:()=>part('month','long'), MMM:()=>part('month','short'), MM:()=>numeric('month','2-digit'), M:()=>numeric('month','numeric'), dd:()=>numeric('day','2-digit'), d:()=>numeric('day','numeric'), EEEE:()=>part('weekday','long'), EEE:()=>part('weekday','short')};\n  return pattern.replace(/'([^']*)'|yyyy|yy|MMMM|MMM|MM|M|dd|d|EEEE|EEE/g,(token,literal)=>literal!==undefined?literal:map[token]());\n}\nfunction styleText(el,size,color,live=false,italic=false) {\n  attr(el,{'font-size':size,fill:color,x:0,y:0});\n  el.style.fontFamily=`${str(live?'liveFontFamily':'fontFamily')}, \"Arial Black\", Arial, sans-serif`;\n  el.style.fontWeight=String(num(live?'liveFontWeight':'fontWeight'));\n  el.style.fontStyle=(live||italic)?'italic':'normal';\n}\nfunction row(prefix,text) {\n  const group=$(prefix+'Row'), fg=$(prefix+'Text'), bg=$(prefix+'Shadow');\n  const visible=yes(prefix+'Show') && !!text.replace(spacingPattern,'').trim();\n  show(group,visible); if(!visible) return null;\n  renderText(fg,text); renderText(bg,text);\n  styleText(fg,num(prefix+'Size'),str(prefix+'Color'),false,prefix==='sub');\n  styleText(bg,num(prefix+'Size'),str(prefix+'ShadowColor'),false,prefix==='sub');\n  attr(bg,{x:num(prefix+'ShadowX'),y:num(prefix+'ShadowY')});\n  // Bounding box includes both copies; centre their union, not just foreground.\n  return {group,b:union(validInk(fg),validInk(bg))};\n}\n// Resolve only known profile values. Never display or log overlay URLs.\nlet activeScene = 'starting', sceneSource = 'field';\nconst profileMap = {mainTitle:'MainTitle',mainShow:'MainShow',subShow:'SubShow',liveShow:'LiveShow',seasonShow:'SeasonShow',bottomMargin:'Margin'};\nconst graphicDefaults={\"Mode\":\"shared\",\"Url\":\"\",\"Width\":400,\"Height\":250,\"Scale\":100,\"Gap\":25,\"X\":0,\"Rotation\":0,\"Opacity\":100,\"Layer\":\"front\",\"Aspect\":true};\nconst graphicTransforms={\"Width\":400,\"Height\":250,\"Scale\":100,\"Gap\":25,\"X\":0,\"Rotation\":0,\"Opacity\":100,\"Layer\":\"front\",\"Aspect\":true};\nfunction blurRadius(strength){const n=Number(strength);return Math.round(3+147*(Number.isFinite(n)&&strength!==null&&strength!==''?Math.max(0,Math.min(100,n)):32)/100);}\nfunction effective(fields) {\n  const v = {...defaults,...fields};\n  const scene = ['starting','ending','brb','privacy'].includes(v.sceneProfile) ? v.sceneProfile : 'starting';\n  v.sceneProfile = scene;\n  if(scene!=='starting') for(const [k,suffix] of Object.entries(profileMap)) v[k]=v[scene+suffix];\n  const mode=v[scene+'GraphicMode'];\n  if(mode==='none')v.seasonShow=false;\n  if(mode==='shared'){\n    if(v.seasonMode==='none')v.seasonShow=false;\n    if(v.seasonMode==='url'||v.seasonMode==='emote')v.seasonUrl=/^https:\\/\\//i.test(String(v.seasonExternalUrl||''))?v.seasonExternalUrl:'';\n  }\n  if(mode==='custom'||mode==='url'||mode==='emote'){\n    for(const suffix of Object.keys(graphicTransforms))v['season'+suffix]=v[scene+'Graphic'+suffix];\n    v.seasonUrl=(mode==='url'||mode==='emote')?(/^https:\\/\\//i.test(String(v[scene+'GraphicExternalUrl']||''))?v[scene+'GraphicExternalUrl']:''):v[scene+'GraphicUrl'];\n  }\n  return v;\n}\nfunction selectProfile() {\n  cfg=effective(cfg);\n  activeScene=cfg.sceneProfile;\n  sceneSource=role==='master'?'master preview':'shared store';\n}\nfunction signature(fields) {\n  const v=effective(fields), scene=v.sceneProfile;\n  const keys=Object.keys(defaults).filter(k=>! /^(starting|ending|brb|privacy)/.test(k) && !['widgetName','seasonMode','seasonExternalUrl'].includes(k));\n  // Compare resolved scene content, not the other profiles.\n  return JSON.stringify(keys.map(k=>v[k]).concat(\n    ['SubtitleMode','Subtitle','Align','Offset'].map(s=>v[scene+s]), scene==='privacy'?Object.keys(defaults).filter(k=>k.startsWith('privacy')&&!k.startsWith('privacyGraphic')).map(k=>v[k]):[]));\n}\nfunction subtitleText(date) {\n  const loc = str('location').trim();\n  switch (str(activeScene+'SubtitleMode')) {\n    case 'none': return '';\n    case 'custom': return str(activeScene+'Subtitle').trim();\n    case 'location': return loc;\n    case 'date': return date;\n    default: return [loc, yes('showDate') ? date : ''].filter(Boolean).join(str('separator'));\n  }\n}\n\nfunction layout() {\n  if(!$('titleCanvas')) return;\n  const zone=timezone();\n  const date=formattedDate(new Date(),str('dateFormat')||defaults.dateFormat,zone,locale());\n  const subtitle=subtitleText(date);\n  renderedSubtitle=yes('subShow')?upper(subtitle):'';\n  setDiagnostic();\n  const rows=[row('main',upper(str('mainTitle').trim())),row('sub',upper(subtitle))].filter(Boolean);\n  const height = rows.reduce((sum,r)=>sum+r.b.height,0) + Math.max(0,rows.length-1)*num('titleGap');\n  const alignment = str(activeScene+'Align'), offset = num(activeScene+'Offset'), margin = num('bottomMargin');\n  const anchorBottom = (alignment==='center' ? 540+height/2 : alignment==='top' ? margin+height : 1080-margin) + offset;\n  let bottom=anchorBottom, top=bottom, left=960,right=960;\n  for(let i=rows.length-1;i>=0;i--) {\n    const {group,b}=rows[i]; const x=960-b.x-b.width/2, y=bottom-b.y-b.height;\n    move(group,x,y); top=bottom-b.height; left=Math.min(left,960-b.width/2); right=Math.max(right,960+b.width/2); bottom=top-num('titleGap');\n  }\n  attr($('titleBounds'),{x:left,y:top,width:right-left,height:Math.max(0,anchorBottom-top)});\n  const badge=$('badge'), txt=$('badgeText'), live=upper(str('liveText').trim());\n  const liveVisible=yes('liveShow')&&!!live.replace(spacingPattern,'').trim();\n  show(badge,liveVisible);\n  if(liveVisible) {\n    renderText(txt,live); styleText(txt,num('liveSize'),str('liveColor'),true);\n    const b=validInk(txt), px=num('livePadX'),py=num('livePadY'),w=b.width+2*px,h=b.height+2*py;\n    attr($('badgeBg'),{x:960-w/2,y:num('liveTop'),width:w,height:h,rx:num('liveRadius'),fill:str('liveBg')});\n    attr(txt,{x:960-b.width/2-b.x,y:num('liveTop')+py-b.y});\n  }\n  const img=$('seasonImage');\n  show(img,yes('seasonShow')&&!!imageSize&&rows.length>0);\n  if(yes('seasonShow')&&imageSize&&rows.length>0) {\n    const factor=num('seasonScale')/100, mw=num('seasonWidth'),mh=num('seasonHeight');\n    const fit=Math.min(mw/imageSize.w,mh/imageSize.h);\n    const w=(yes('seasonAspect')?imageSize.w*fit:mw)*factor, h=(yes('seasonAspect')?imageSize.h*fit:mh)*factor;\n    const x=960+num('seasonX'), y=top-num('seasonGap')-h/2;\n    $(str('seasonLayer')==='behind'?'seasonBack':'seasonFront').appendChild(img);\n    attr(img,{x:-w/2,y:-h/2,width:w,height:h,opacity:num('seasonOpacity')/100,preserveAspectRatio:yes('seasonAspect')?'xMidYMid meet':'none',transform:`translate(${x} ${y}) rotate(${num('seasonRotation')})`});\n  }\n  show($('guides'),yes('debug'));\n  $('debugText').textContent=`V1.7.8.1 | 1920×1080 | Scene: ${activeScene} (${sceneSource}) | ${alignment} ${offset}px | ${zoneStatus} | Font: ${fontStatus}${left<96||right>1824||top<54||anchorBottom>1026?' | TITLE OUTSIDE SAFE AREA':''}`;\n}\n// V1.4: keep the entire canvas hidden until assets and layout are ready.\nconst FADE_OUT_MS = 100;\nconst ASSET_TIMEOUT_MS = 8000;\nconst delay = ms => new Promise(resolve => setTimeout(resolve, ms));\nfunction bounded(promise, label) {\n  let timeout;\n  return Promise.race([\n    promise,\n    new Promise((_, reject) => {\n      timeout = setTimeout(() => reject(new Error(label + ' timed out')), ASSET_TIMEOUT_MS);\n    })\n  ]).finally(() => clearTimeout(timeout));\n}\nfunction imageUrl() {\n  const v=cfg.seasonUrl;\n  return typeof v==='string'?v:Array.isArray(v)?String(v[0]||''):v&&typeof v.url==='string'?v.url:'';\n}\nasync function loadImage(id) {\n  imageSize=null;\n  const img=$('seasonImage');\n  img.removeAttribute('href');\n  img.removeAttributeNS('http://www.w3.org/1999/xlink','href');\n  const url=imageUrl();\n  if(!yes('seasonShow')||!url) return;\n  try {\n    const probe=new Image();\n    await bounded(new Promise((resolve,reject)=>{\n      probe.onload=resolve;\n      probe.onerror=()=>reject(new Error('Seasonal image failed'));\n      probe.src=url;\n    }), 'Seasonal image');\n    if(id!==revision)return;\n    if(!probe.naturalWidth||!probe.naturalHeight)return;\n    imageSize={w:probe.naturalWidth,h:probe.naturalHeight};\n    img.setAttribute('href',url);\n    img.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',url);\n  } catch(error) {\n    if(id===revision) console.warn('IRL Title: seasonal image omitted.',error);\n  }\n}\nasync function loadFonts(id) {\n  const url=str('fontUrl').trim();\n  fontStatus=url?'loading':'fallback / local';\n  if(fontLink && fontHref!==url){fontLink.remove();fontLink=null;fontPromise=null;}\n  if(!url)return true; // Explicitly configured local/fallback mode.\n  try {\n    if(!document.fonts)throw new Error('Font Loading API unavailable');\n    const parsed=new URL(url);\n    if(parsed.protocol!=='https:')throw new Error('HTTPS required');\n    if(!fontPromise){\n      const link=document.createElement('link');\n      link.rel='stylesheet';link.href=parsed.href; fontLink=link;fontHref=url;\n      fontPromise=bounded(new Promise((resolve,reject)=>{\n        link.onload=resolve;\n        link.onerror=()=>reject(new Error('Font stylesheet failed'));\n        document.head.appendChild(link);\n      }), 'Font stylesheet');\n    }\n    await fontPromise;\n    if(id!==revision)return false;\n    const zone=timezone();\n    const date=formattedDate(new Date(),str('dateFormat')||defaults.dateFormat,zone,locale());\n    const sample=s=>'A'+upper(s).replace(spacingPattern,'');\n    const [a,b,c]=await bounded(Promise.all([\n      document.fonts.load(`${num('fontWeight')} ${num('mainSize')}px \"${str('fontFamily')}\"`,sample(str('mainTitle'))),\n      document.fonts.load(`italic ${num('liveFontWeight')} ${num('liveSize')}px \"${str('liveFontFamily')}\"`,sample(str('liveText'))),\n      document.fonts.load(`italic ${num('fontWeight')} ${num('subSize')}px \"${str('fontFamily')}\"`,sample(subtitleText(date)))\n    ]), 'Web fonts');\n    if(id!==revision)return false;\n    if(!a.length||!b.length||!c.length)throw new Error('Check font family / weight');\n    fontStatus='web faces loaded';\n    return true;\n  } catch(error) {\n    if(id===revision){\n      fontStatus='system fallback';\n      if(fontLink)fontLink.remove();\n      fontLink=null;fontPromise=null;fontHref=null;\n      console.warn('[IRL Resilience] Web font unavailable; using system fallback.',error);\n    }\n    return id===revision;\n  }\n}\n// V1.7.8: hidden layout validation and visibility recovery.\nlet rawFields=null, desired=null, rendering=false, retryTimer;\nlet stableStamp=null, renderedSubtitle='', requestedSignature='';\nfunction setDiagnostic() {\n  const canvas=$('titleCanvas');\n  let bg=$('testBackground');\n  if(!bg) {\n    bg=document.createElementNS('http://www.w3.org/2000/svg','rect');\n    attr(bg,{id:'testBackground',x:0,y:0,width:1920,height:1080,'pointer-events':'none'});\n    canvas.insertBefore(bg,canvas.firstChild);\n  }\n  const c=str('testBackgroundColor');\n  attr(bg,{fill:typeof CSS!=='undefined'&&CSS.supports('color',c)?c:(/^#[0-9a-f]{6}$/i.test(c)?c:'#303030')});\n  show(bg,activeScene!=='privacy'&&yes('testBackground'));\n}\nfunction visibleSubtitle() {\n  if(!yes('subShow'))return '';\n  const date=formattedDate(new Date(),str('dateFormat')||defaults.dateFormat,timezone(),locale());\n  return upper(subtitleText(date));\n}\nfunction validInk(el) {\n  const raw=box(el), b=ink(el);\n  for(const r of [raw,b]) {\n    if(![r.x,r.y,r.width,r.height].every(Number.isFinite)||r.width<=0||r.height<=0)\n      throw Error('Invalid text measurement: '+el.id);\n  }\n  return b;\n}\nfunction geometryStamp() {\n  const rect=$('titleCanvas').getBoundingClientRect();\n  if(rect.width<=0||rect.height<=0)throw Error('Canvas has no layout size');\n  const values=[], rows=[];\n  for(const prefix of ['main','sub']) {\n    const g=$(prefix+'Row');\n    if(g.getAttribute('display')==='none')continue;\n    const b=union(validInk($(prefix+'Text')),validInk($(prefix+'Shadow')));\n    const t=g.transform.baseVal.getItem(0).matrix;\n    if(![t.e,t.f].every(Number.isFinite)||Math.abs(t.e+b.x+b.width/2-960)>1)\n      throw Error('Invalid title alignment');\n    rows.push({b,t});\n    values.push(b.x,b.y,b.width,b.height,t.e,t.f);\n  }\n  const height=rows.reduce((sum,r)=>sum+r.b.height,0)+Math.max(0,rows.length-1)*num('titleGap');\n  const align=str(activeScene+'Align'), margin=num('bottomMargin');\n  let bottom=(align==='center'?540+height/2:align==='top'?margin+height:1080-margin)+num(activeScene+'Offset');\n  for(let i=rows.length-1;i>=0;i--){\n    const {b,t}=rows[i];\n    if(Math.abs(t.f+b.y+b.height-bottom)>1)throw Error('Invalid vertical alignment');\n    bottom-=b.height+num('titleGap');\n  }\n  if($('badge').getAttribute('display')!=='none') {\n    const b=validInk($('badgeText'));\n    if(Math.abs(b.x+b.width/2-960)>1||Math.abs(b.y-num('liveTop')-num('livePadY'))>1)throw Error('Invalid LIVE alignment');\n    values.push(b.x,b.y,b.width,b.height);\n  }\n  const img=$('seasonImage');\n  if(img.getAttribute('display')!=='none') {\n    const b=box(img);\n    if(![b.x,b.y,b.width,b.height].every(Number.isFinite)||b.width<=0||b.height<=0)\n      throw Error('Invalid image measurement');\n    values.push(b.x,b.y,b.width,b.height);\n  }\n  return JSON.stringify(values.map(v=>Math.round(v*10)/10));\n}\n// Hidden CEF sources may pause animation frames. Timer fallback still requires valid measurements.\nfunction frame() {\n  return new Promise(resolve=>{\n    let raf, timeout;\n    const done=()=>{clearTimeout(timeout); if(raf!=null)cancelAnimationFrame(raf);resolve();};\n    timeout=setTimeout(done,100);\n    if(typeof requestAnimationFrame==='function')raf=requestAnimationFrame(done);\n  });\n}\nfunction hideNow() {\n  const canvas=$('titleCanvas');\n  canvas.classList.remove('is-visible');canvas.style.visibility='hidden';\n}\nasync function settle(id) {\n  for(let attempt=0;attempt<5;attempt++) {\n    if(id!==revision)return null;\n    try {\n      layout();\n      const a=geometryStamp();\n      await frame(); if(id!==revision)return null;\n      const b=geometryStamp();\n      await frame(); if(id!==revision)return null;\n      const c=geometryStamp();\n      if(a===b&&b===c)return c;\n    }catch(error){if(attempt===4)console.warn('[IRL Title] Layout not ready',error);}\n    await delay(80);\n  }\n  return null;\n}\n\n// Privacy background is outside the fading SVG. No image is ever appended to the DOM.\nlet privacyState=null, privacyShield=null, previousBodyBackground=null;\nfunction ensurePrivacyShield(){\n  if(privacyShield)return privacyShield;\n  previousBodyBackground=[document.body.style.getPropertyValue('background'),document.body.style.getPropertyPriority('background')];\n  document.body.style.setProperty('background','#171717','important');\n  const el=document.createElement('div');el.id='privacyShield';\n  el.style.cssText='position:absolute;inset:0;background:#171717;pointer-events:none;overflow:hidden;';\n  const title=document.getElementById('titleCanvas');title.parentNode.insertBefore(el,title);\n  privacyShield=el;return el;\n}\nfunction stopPrivacy(){\n  if(privacyState){privacyState.stop();privacyState=null;}\n  if(privacyShield){privacyShield.remove();privacyShield=null;}\n  if(previousBodyBackground){\n    document.body.style.removeProperty('background');\n    if(previousBodyBackground[0])document.body.style.setProperty('background',...previousBodyBackground);\n    previousBodyBackground=null;\n  }\n}\nfunction normalizeTwitch(input){\n  let v=String(input||'').trim().toLowerCase();\n  if(v.startsWith('@'))v=v.slice(1);\n  if(/^[a-z0-9_]{1,25}$/.test(v))return v;\n  const m=v.match(/^(?:https?:\\/\\/)?(?:www\\.|m\\.)?twitch\\.tv\\/([a-z0-9_]{1,25})\\/?(?:[?#].*)?$/);\n  if(!m||['directory','videos','settings','search','login','signup','downloads','inventory','subscriptions','wallet','drops','turbo'].includes(m[1]))return '';\n  return m[1];\n}\nfunction pixelWidth(strength){\n  const n=Number(strength);\n  const v=Number.isFinite(n)&&strength!==null&&strength!==''?Math.max(0,Math.min(100,n)):65;\n  return Math.round(142-134*v/100);\n}\nfunction likelyOfflinePlaceholder(d,w=48,h=27){\n  let neutral=0,total=0,outer=0,outerNeutral=0,outerSum=0,outerSq=0,centerContrast=0;\n  for(let y=0;y<h;y++)for(let x=0;x<w;x++){\n    const i=(y*w+x)*4,r=d[i],g=d[i+1],b=d[i+2],l=(r+g+b)/3;\n    const n=Math.max(r,g,b)-Math.min(r,g,b)<=20;\n    total++;if(n)neutral++;\n    if(x<w*.20||x>=w*.80||y<h*.15||y>=h*.85){outer++;if(n)outerNeutral++;outerSum+=l;outerSq+=l*l;}\n  }\n  const mean=outerSum/outer,sd=Math.sqrt(Math.max(0,outerSq/outer-mean*mean));\n  for(let y=Math.floor(h*.25);y<h*.75;y++)for(let x=Math.floor(w*.30);x<w*.70;x++){\n    const i=(y*w+x)*4,l=(d[i]+d[i+1]+d[i+2])/3;if(Math.abs(l-mean)>22)centerContrast++;\n  }\n  return neutral/total>.97&&outerNeutral/outer>.99&&mean>=18&&mean<=100&&sd<5&&centerContrast>total*.045;\n}\nfunction makePrivacy(shield){\n  const c=document.createElement('canvas');c.width=640;c.height=360;\n  c.style.cssText='width:100%;height:100%;display:block;';shield.appendChild(c);\n  const ctx=c.getContext('2d',{alpha:false});if(!ctx)throw Error('Privacy canvas unavailable');\n  let settings={}, alive=true, raf=0, phase=0,last=0,prev=performance.now(), attempted=false, extracted=null, pending=null, timeout=0;\n  let sourceState='Environmental fallback: no thumbnail', sourceURL='', tiny=null, capturedName='', capturedDetail=null,lastLight='night', frozenFrame=null, photo=null, photoKey='';\n  let colors=['#171717','#526d7e','#344550','#625746','#91785a'];\n  const fixed=colors.slice();\n  function status(reason){sourceState=reason;console.log('[IRL Privacy]',reason);}\n  function paintStatus(){\n    if(!latest||![true,1,'true','1','on'].includes(latest.debug))return;\n    const el=document.getElementById('debugText');if(!el)return;\n    const svgNS='http://www.w3.org/2000/svg';\n    const base=(el.firstElementChild?el.firstElementChild.textContent:el.textContent.split(' | Privacy source:')[0]).split(' | Engine:')[0];\n    const detail=photo&&settings.mode==='pixel'?' | Pixelation: '+settings.detail+'x'+Math.max(1,Math.round(settings.detail*9/16)):photo&&settings.mode==='frost'?' | Frosted: '+settings.detail+'px / radius '+settings.blur+'px':'';\n    const lines=[base+' | Engine: '+(window.IRLTitleBootSource||'remote')+' | Config: '+configSource,'Session '+session+' | Requests '+captures+(capturedAt?' | Captured '+new Date(capturedAt).toISOString().slice(11,19)+' UTC':''),'Privacy source: '+sourceState+detail];\n    const stamp=JSON.stringify(lines);\n    if(el.getAttribute('data-irl-debug')===stamp&&el.children.length===3)return;\n    el.textContent='';\n    const x='110';el.setAttribute('x',x);el.setAttribute('y','86');\n    for(let i=0;i<lines.length;i++){const span=document.createElementNS(svgNS,'tspan');span.setAttribute('x',x);span.setAttribute('dy',i===0?'0':'1.35em');span.textContent=lines[i];el.appendChild(span);}\n    el.setAttribute('data-irl-debug',stamp);\n  }\n  const $=id=>({value:settings[id]});\n  var cities={auckland:[-36.85,174.76,\"Pacific/Auckland\"],wellington:[-41.29,174.78,\"Pacific/Auckland\"],christchurch:[-43.53,172.63,\"Pacific/Auckland\"],queenstown:[-45.03,168.66,\"Pacific/Auckland\"],seoul:[37.57,126.98,\"Asia/Seoul\"],busan:[35.18,129.08,\"Asia/Seoul\"],tokyo:[35.68,139.69,\"Asia/Tokyo\"],sydney:[-33.87,151.21,\"Australia/Sydney\"],melbourne:[-37.81,144.96,\"Australia/Melbourne\"],singapore:[1.35,103.82,\"Asia/Singapore\"],london:[51.51,-.13,\"Europe/London\"],\"new york\":[40.71,-74.01,\"America/New_York\"]};\n\n  function solar(d,lat,lon){var rad=Math.PI/180,n=(d.getTime()-Date.UTC(d.getUTCFullYear(),0,1))/86400000+1,g=2*Math.PI/365*(n-1),dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),ha=((d.getUTCHours()*60+d.getUTCMinutes()+d.getUTCSeconds()/60+eq+4*lon)/4-180)*rad;return Math.asin(Math.sin(lat*rad)*Math.sin(dec)+Math.cos(lat*rad)*Math.cos(dec)*Math.cos(ha))/rad;}\n\n  function rgb(h){return [1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16);});}\nfunction hex(a){return \"#\"+a.map(function(v){return Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,\"0\");}).join(\"\");}\nfunction mix(a,b,t){var x=rgb(a),y=rgb(b);return hex(x.map(function(v,i){return v*(1-t)+y[i]*t;}));}\nfunction lum(h){var a=rgb(h);return .2126*a[0]+.7152*a[1]+.0722*a[2];}\n\n  function getColors(v){\n    const name=String(v.location||'').trim().toLowerCase().split(',')[0].trim(),loc=cities[name];\n    let zone=v.zoneMode==='manual'?v.manualZone:v.zoneMode==='device'?undefined:loc?loc[2]:undefined;\n    try{new Intl.DateTimeFormat('en',{timeZone:zone});}catch(_){zone=undefined;}\n    const now=new Date(), elevation=loc?solar(now,loc[0],loc[1]):null;\n    const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',hourCycle:'h23'}).format(now));\n    const month=Number(new Intl.DateTimeFormat('en-GB',{timeZone:zone,month:'numeric'}).format(now));\n    let season=['winter','spring','summer','autumn'][Math.floor(month%12/3)];\n    if(loc&&loc[0]<0)season={winter:'summer',summer:'winter',spring:'autumn',autumn:'spring'}[season];\n    if(!loc)season='unknown';\n    const autoLight=elevation===null?(hour<6||hour>=20?'night':hour<8||hour>=18?'dawn':'day'):(elevation< -6?'night':elevation<10?'dawn':'day');\n    const light=settings.lighting==='auto'?autoLight:settings.lighting;lastLight=light;\n    const env={day:['#343c42','#8da8b5','#6b858e','#a99b81','#c0ae92'],dawn:['#23252d','#656e89','#485566','#8e7166','#b28c68'],night:fixed};\n    let base=(env[light]||fixed).slice();\n    const tint={summer:'#b5a18b',winter:'#8195a8',spring:'#849981',autumn:'#a18060'}[season];\n    if(tint)base=base.map(v=>mix(v,tint,.06));\n    const p=settings.palette;\n    let result=p==='fixed'?fixed.slice():p==='auto'&&extracted?extracted.slice(0,settings.count).map((v,i)=>mix(v,base[Math.round(i*4/Math.max(1,Math.min(settings.count,extracted.length)-1))],.25)):base;\n    if(p!=='fixed'){\n      if(settings.treatment==='premium')result=result.map((v,i)=>mix(v,fixed[Math.round(i*4/Math.max(1,result.length-1))],.55));\n      if(settings.treatment==='warm')result=result.map(v=>mix(v,'#bd956c',.32));\n      if(settings.treatment==='cool')result=result.map(v=>mix(v,'#6388ae',.32));\n      if(settings.treatment==='mono')result=result.map(v=>hex([lum(v),lum(v),lum(v)]));\n    }\n    const weather=settings.weather,wt={cloudy:'#80858a',rain:'#405060',fog:'#969c9f',snow:'#a1b5c3'}[weather];\n    if(wt&&p!=='fixed')result=result.map(v=>mix(v,wt,.22));\n    if(weather==='clear'&&p!=='fixed')result=result.map((v,i)=>mix(v,base[i%5],.12));\n    const gain=settings.brightness/100*(p==='fixed'?1:light==='night'?.63:light==='dawn'?.84:1.15), cap=p==='fixed'?190:light==='night'?100:light==='dawn'?165:230;\n    return result.map(v=>{let a=rgb(v).map(x=>x*gain),l=.2126*a[0]+.7152*a[1]+.0722*a[2];if(l>cap)a=a.map(x=>x*cap/l);return hex(a);});\n  }\n  function glow(x,y,r,col,alpha){var g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+\"00\");ctx.globalAlpha=alpha;ctx.fillStyle=g;ctx.fillRect(0,0,640,360);ctx.globalAlpha=1;}\nfunction draw(t){var w=640,h=360,mode=$(\"mode\").value,intensity=Number($(\"intensity\").value)/100;\nctx.globalAlpha=1;ctx.fillStyle=colors[0];ctx.fillRect(0,0,w,h);\n\nif(mode===\"solid\"){ctx.fillStyle=settings.solid;ctx.fillRect(0,0,w,h);return;}\nif((mode==='pixel'||mode==='blur'||mode==='frost')&&photo&&settings.palette==='auto'){\n  ctx.drawImage(photo,0,0,w,h);return;\n}\nif(mode==='blur'||mode==='pixel'||mode==='frost')mode='ambient';\nif(mode===\"mosaic\"){var n=Math.max(12,Number($(\"tile\").value)||32),drift=$(\"motion\").value===\"drift\";for(var y=0;y<h;y+=n)for(var x=0;x<w;x+=n){var xx=x+(drift?t*15:0),yy=y+(drift?t*6:0),p=drift?0:t;var u=Math.max(0,Math.min(colors.length-1,(Math.sin(xx*.013+p*.17)+Math.cos(yy*.019-p*.13)+Math.sin((xx+yy)*.009+p*.09)+3)/6*(colors.length-1))),i=Math.floor(u);ctx.fillStyle=mix(colors[0],mix(colors[i],colors[Math.min(colors.length-1,i+1)],u-i),.4+.6*intensity);ctx.fillRect(x,y,n,n);}return;}\nif(mode===\"waves\"){for(var i=0;i<7;i++){ctx.beginPath();ctx.moveTo(0,h);for(var x=0;x<=w;x+=4)ctx.lineTo(x,95+i*36+Math.sin(x*.008+t*.18+i*.7)*45);ctx.lineTo(w,h);ctx.closePath();ctx.fillStyle=colors[1+i%4];ctx.globalAlpha=.10+.20*intensity;ctx.fill();}ctx.globalAlpha=1;return;}\nif(mode===\"frost\"||mode===\"bokeh\"){for(var j=0;j<(mode===\"frost\"?13:22);j++){var x=w*(.5+.49*Math.sin(j*23.13+t*.07)),y=h*(.5+.49*Math.cos(j*9.35+t*.09)),r=mode===\"frost\"?100+j%5*25:22+j%6*9;glow(x,y,r,colors[1+j%4],.12+.35*intensity);}return;}\nvar fixedMode=$(\"palette\").value===\"fixed\";\nif(fixedMode){glow(w*(.18+.045*Math.sin(t*.18)),h*(.2+.05*Math.cos(t*.15)),w*.47,colors[1],.5+.5*intensity);glow(w*(.86+.04*Math.cos(t*.14)),h*(.82+.04*Math.sin(t*.19)),w*.45,colors[4],.5+.5*intensity);}\nelse for(var j=0;j<Math.min(4,colors.length-1);j++){var xx=w*(.5+.38*Math.sin(t*.09+j*2.2+4)),yy=h*(.5+.38*Math.cos(t*.08+j*1.9+4));glow(xx,yy,240,colors[Math.max(1,Math.round((j+1)*(colors.length-1)/4))],.4+.6*intensity);}\nif(mode===\"particles\"||settings.particles){for(var j=0;j<55;j++){var x=((j*137.3+t*(2+j%3))%w+w)%w,y=((j*71.2-t*(2+j%5))%h+h)%h;ctx.globalAlpha=(.12+j%4*.08)*intensity;ctx.fillStyle=colors[4];ctx.beginPath();ctx.arc(x,y,1+j%4,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;}\n}\n\n  const clamp=(v,min,max,d)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):d;\n  const choose=(v,a,d)=>a.includes(v)?v:d;\n  let latest=null, session=1, captures=0, capturedAt=null, suspended=false, fadeStart=null, transitionFrom=null;\n  function discardCapture(){\n    clearTimeout(timeout);\n    if(pending){pending.onload=pending.onerror=null;pending.removeAttribute('src');pending=null;}\n    attempted=false;extracted=null;frozenFrame=null;photo=null;photoCache=null;photoKey='';capturedName='';capturedAt=null;fadeStart=null;transitionFrom=null;\n  }\n  function lifecycle(active,reason){\n    if(!alive)return;\n    if(!active){\n      if(suspended)return;\n      suspended=true;discardCapture();\n      if(latest){colors=getColors(latest);draw(phase);}\n      console.log('[IRL Privacy] INACTIVE',reason,'session',session);\n      return;\n    }\n    if(!suspended)return;\n    suspended=false;session++;\n    console.log('[IRL Privacy] ACTIVE',reason,'session',session);\n    if(latest)update(latest);\n  }\n  function refresh(reason){\n    if(!alive||!latest)return;\n    discardCapture();session++;\n    console.log('[IRL Privacy] REFRESH',reason,'session',session);\n    update(latest);\n  }\n  function drawFrame(){\n    draw(phase);\n    if(transitionFrom&&fadeStart!==null){\n      const t=Math.min(1,(performance.now()-fadeStart)/300);\n      if(t<1){ctx.globalAlpha=1-t;ctx.drawImage(transitionFrom,0,0,640,360);ctx.globalAlpha=1;}\n      else{transitionFrom=null;fadeStart=null;}\n    }\n  }\n  function tick(n){\n    if(!alive)return;\n    if(n-last>=1000/15){const delta=Math.min(100,n-prev);prev=n;last=n;if(settings.motion!=='static')phase+=delta/1000*settings.speed/20;\n      try{drawFrame();paintStatus();}catch(e){console.warn('[IRL Privacy] Animation stopped; opaque fallback retained',e);c.style.display='none';return;}\n    }\n    raf=requestAnimationFrame(tick);\n  }\n\n  // Process the frozen source into an opaque bitmap before any visible draw.\n  // Three separable box passes approximate a Gaussian blur; radius is expressed\n  // in 1920-wide design pixels, not OBS Dual Kawase units.\n  function rebuildPhoto(){\n    photo=null;\n    if(!frozenFrame||settings.palette!=='auto'||!['frost','blur','pixel'].includes(settings.mode))return;\n    const key=JSON.stringify([settings.mode,settings.detail,settings.mode==='pixel'?0:settings.blur,settings.brightness,lastLight]);\n    if(photoKey===key&&photoCache){photo=photoCache;return;}\n    const small=document.createElement('canvas');small.width=settings.detail;small.height=Math.max(1,Math.round(settings.detail*9/16));\n    small.getContext('2d',{alpha:false}).drawImage(frozenFrame,0,0,small.width,small.height);\n    const out=document.createElement('canvas');out.width=640;out.height=360;\n    const oc=out.getContext('2d',{alpha:false,willReadFrequently:true});oc.imageSmoothingEnabled=settings.mode!=='pixel';oc.drawImage(small,0,0,640,360);\n    const data=oc.getImageData(0,0,640,360),w=640,h=360;\n    let src=data.data,tmp=new Uint8ClampedArray(src.length);\n    const radius=Math.max(1,Math.round(settings.blur/3/Math.sqrt(3)));\n    function pass(from,to,horizontal){\n      const lines=horizontal?h:w,length=horizontal?w:h,step=horizontal?4:w*4;\n      for(let l=0;l<lines;l++){\n        const base=horizontal?l*w*4:l*4;\n        for(let ch=0;ch<3;ch++){\n          let sum=0;\n          for(let k=-radius;k<=radius;k++)sum+=from[base+Math.max(0,Math.min(length-1,k))*step+ch];\n          for(let x=0;x<length;x++){\n            const i=base+x*step+ch;to[i]=sum/(2*radius+1);\n            sum+=from[base+Math.min(length-1,x+radius+1)*step+ch]-from[base+Math.max(0,x-radius)*step+ch];\n          }\n        }\n      }\n    }\n    if(settings.mode!=='pixel'){for(let j=0;j<3;j++){pass(src,tmp,true);pass(tmp,src,false);}}\n    const gain=settings.brightness/100*(lastLight==='night'?.72:lastLight==='dawn'?.88:1);\n    for(let i=0;i<src.length;i+=4){src[i]*=gain;src[i+1]*=gain;src[i+2]*=gain;src[i+3]=255;}\n    oc.putImageData(data,0,0);small.width=small.height=0;\n    photo=photoCache=out;photoKey=key;\n  }\n  let photoCache=null;\n\n  function capture(name){\n    attempted=true;capturedName=name;capturedDetail=settings.detail;captures++;status('Loading Twitch thumbnail — session '+session+', request '+captures);\n    const im=new Image();pending=im;im.crossOrigin='anonymous';\n    function finish(){clearTimeout(timeout);im.onload=im.onerror=null;im.removeAttribute('src');pending=null;}\n    timeout=setTimeout(()=>{finish();status('Environmental fallback: timeout');},12000);\n    im.onerror=()=>{finish();status('Environmental fallback: thumbnail unavailable or CORS blocked');};\n    im.onload=()=>{\n      if(!alive||suspended||pending!==im){finish();return;}\n      try{\n        // Reject clearly non-preview dimensions and uniform/near-uniform placeholders.\n        // A normal-looking offline image cannot be reliably identified without a live-status API.\n        if(im.naturalWidth<160||im.naturalHeight<90||Math.abs(im.naturalWidth/im.naturalHeight-16/9)>.15)throw Error('Unexpected thumbnail dimensions');\n        var s=document.createElement(\"canvas\");s.width=48;s.height=27;var sc=s.getContext(\"2d\",{willReadFrequently:true});sc.drawImage(im,0,0,48,27);var d=sc.getImageData(0,0,48,27).data,bins={};for(var i=0;i<d.length;i+=4){var r=d[i],g=d[i+1],b=d[i+2],k=[r>>5,g>>5,b>>5].join(\",\"),v=bins[k]||(bins[k]={n:0,r:0,g:0,b:0});v.n++;v.r+=r;v.g+=g;v.b+=b;}const counts=Object.values(bins).map(v=>v.n);\n        if(likelyOfflinePlaceholder(d))throw Error('Likely Twitch offline placeholder');\n        if(counts.length<2||Math.max(...counts)>=48*27*.995)throw Error('Uniform thumbnail / possible placeholder');\n        transitionFrom=document.createElement('canvas');transitionFrom.width=640;transitionFrom.height=360;\n        transitionFrom.getContext('2d',{alpha:false}).drawImage(c,0,0);\n        var candidates=Object.values(bins).sort(function(a,b){return b.n-a.n;}).map(function(v){return hex([v.r/v.n,v.g/v.n,v.b/v.n]);});var selected=[candidates[0]];while(selected.length<24){var best=null,score=-1;candidates.forEach(function(h,j){if(selected.includes(h))return;var a=rgb(h),distance=Math.min.apply(null,selected.map(function(v){var b=rgb(v);return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);}));var z=distance/(1+j*.035);if(z>score){score=z;best=h;}});selected.push(best||selected[0]);}extracted=selected.sort(function(a,b){return lum(a)-lum(b);});\n\n        frozenFrame=document.createElement('canvas');frozenFrame.width=640;frozenFrame.height=360;\n        frozenFrame.getContext('2d',{alpha:false}).drawImage(im,0,0,640,360);\n        photoKey='';photoCache=null;\n        s.width=s.height=0;\n        capturedAt=Date.now();colors=getColors(latest);rebuildPhoto();fadeStart=performance.now();status(photo?'Twitch processed bitmap frozen':'Twitch palette frozen ('+Math.min(settings.count,extracted.length)+' colours)');console.log('[IRL Privacy] Original CDN URL (diagnostic only):',sourceURL);\n      }catch(e){extracted=null;tiny=null;frozenFrame=null;photo=null;photoCache=null;transitionFrom=null;fadeStart=null;capturedAt=null;colors=getColors(latest);status('Environmental fallback: '+e.message);}\n      finally{finish();}\n    };\n    sourceURL='https://static-cdn.jtvnw.net/previews-ttv/live_user_'+name+'-640x360.jpg?probe='+Date.now();im.src=sourceURL;\n  }\n  function update(v){\n    latest=v;\n    settings={mode:choose(v.privacyEffect,['ambient','mosaic','frost','particles','waves','bokeh','solid','pixel','blur'],'ambient'),palette:choose(v.privacyPalette,['auto','fixed','environment'],'auto'),lighting:choose(v.privacyLighting,['auto','day','dawn','night'],'auto'),weather:choose(v.privacyWeather,['neutral','clear','cloudy','rain','fog','snow'],'neutral'),brightness:clamp(v.privacyBrightness,60,150,100),speed:clamp(v.privacySpeed,0,100,20),intensity:clamp(v.privacyIntensity,0,100,50),tile:clamp(v.privacyTile,12,96,32),motion:choose(v.privacyMotion,['organic','drift','static'],'organic')};\n    if(settings.mode==='ambient')settings.intensity=clamp(v.privacyAmbientStrength,0,100,50);\n    if(settings.mode==='mosaic')settings.intensity=clamp(v.privacyMosaicStrength,0,100,50);\n    settings.treatment=choose(v.privacyTreatment,['natural','premium','warm','cool','mono'],'natural');\n    settings.count=Math.round(clamp(v.privacyColors,5,24,12));\n    settings.detail=settings.mode==='pixel'?pixelWidth(v.privacyPixelStrength):Math.round(clamp(v.privacyPhotoWidth,8,640,200));\n    settings.blur=blurRadius(v.privacyBlurStrength);\n    settings.particles=[true,1,'true','1','on'].includes(v.privacyParticles);\n    settings.solid=/^#[0-9a-f]{6}$/i.test(v.privacySolidColor)?v.privacySolidColor:'#171717';\n    const spatial=['pixel','blur'].includes(settings.mode);\n    if(settings.mode==='blur')settings.mode='frost';\n    const name=normalizeTwitch(v.privacyTwitch);\n    if(attempted&&name!==capturedName)discardCapture();\n    if(settings.palette==='fixed')status('Fixed Ambient palette');\n    else if(settings.palette==='environment')status('Environmental palette selected');\n    else if(!name)status('Environmental fallback: no valid Twitch channel');\n    else if(extracted)status('Twitch palette frozen ('+Math.min(settings.count,extracted.length)+' colours)');\n    colors=getColors(v);rebuildPhoto();if(photo)status('Twitch processed bitmap frozen');draw(phase);\n    if(!suspended&&!attempted&&settings.mode!=='solid'&&settings.palette==='auto'&&/^[a-z0-9_]{1,25}$/.test(name))capture(name);\n    if(!raf)raf=requestAnimationFrame(tick);paintStatus();\n  }\n  return {update,lifecycle,refresh,stop(){alive=false;cancelAnimationFrame(raf);discardCapture();c.remove();}};\n}\n// A hidden/visible pair is required; duplicate active events never trigger another capture.\nlet obsActive=null, obsVisible=null, hostVisible=true;\nfunction updatePrivacyActivation(reason){\n  if(!privacyState)return;\n  const active=!document.hidden&&obsActive!==false&&obsVisible!==false&&hostVisible;\n  privacyState.lifecycle(active,reason);\n}\ndocument.addEventListener('visibilitychange',()=>updatePrivacyActivation('document visibility'));\nwindow.addEventListener('pagehide',()=>{hostVisible=false;updatePrivacyActivation('pagehide');});\nwindow.addEventListener('pageshow',()=>{hostVisible=true;updatePrivacyActivation('pageshow');});\nwindow.addEventListener('obsSourceActiveChanged',e=>{\n  if(typeof e.detail?.active==='boolean')obsActive=e.detail.active;\n  updatePrivacyActivation('OBS active '+obsActive);\n});\nwindow.addEventListener('obsSourceVisibleChanged',e=>{\n  if(typeof e.detail?.visible==='boolean')obsVisible=e.detail.visible;\n  updatePrivacyActivation('OBS visible '+obsVisible);\n});\nwindow.addEventListener('message',e=>{\n  if(e.origin!=='https://cliffcreates.github.io'||e.source!==window.parent||e.data?.type!=='IRLPrivacyVisibility'||typeof e.data.visible!=='boolean')return;\n  hostVisible=e.data.visible;updatePrivacyActivation('TVU wrapper visibility '+hostVisible);\n});\nfunction syncPrivacy(fields){\n  const v=effective(fields);\n  if(v.sceneProfile!=='privacy'){stopPrivacy();return;}\n  const shield=ensurePrivacyShield();\n  try{if(!privacyState){privacyState=makePrivacy(shield);updatePrivacyActivation('initial visibility');}privacyState.update(v);}\n  catch(e){console.warn('[IRL Privacy] Opaque fallback retained',e);}\n}\n\nfunction requestRender(fields,force=false,immediate=false) {\n  const sig=signature(fields);\n  if(!force&&sig===requestedSignature&&(rendering||stableStamp!==null))return;\n  desired={...fields};requestedSignature=sig;\n  syncPrivacy(fields);\n  if(immediate)hideNow();\n  init(desired).catch(report);\n}\nasync function init(fields) {\n  const id=++revision;\n  clearTimeout(retryTimer);clearInterval(timer);\n  rendering=true;stableStamp=null;\n  const canvas=$('titleCanvas');\n  try {\n    if(canvas.style.visibility==='visible') {\n      canvas.classList.remove('is-visible');\n      await delay(FADE_OUT_MS);\n      if(id!==revision)return;\n    }\n    hideNow();\n    cfg={...defaults,...fields};selectProfile();\n    const [fontsReady]=await Promise.all([loadFonts(id),loadImage(id)]);\n    if(id!==revision)return;\n    if(!fontsReady)throw Error('Fonts not ready');\n    const stamp=await settle(id);\n    if(id!==revision)return;\n    if(stamp===null)throw Error('Layout not stable');\n    stableStamp=stamp;\n    canvas.style.visibility='visible';\n    void getComputedStyle(canvas).opacity;\n    canvas.classList.add('is-visible');\n    timer=setInterval(()=>{\n      if(id===revision&&!rendering&&visibleSubtitle()!==renderedSubtitle)\n        requestRender(desired,true);\n    },15000);\n  }catch(error){\n    if(id===revision){\n      hideNow();stableStamp=null;\n      console.warn('[IRL Title] Waiting for valid render',error);\n      retryTimer=setTimeout(()=>{if(id===revision&&desired)requestRender(desired,true);},3000);\n    }\n  }finally{if(id===revision)rendering=false;}\n}\nfunction recoverVisibility() {\n  if(document.hidden||rendering||!desired)return;\n  try {\n    if(stableStamp!==null&&geometryStamp()===stableStamp&&visibleSubtitle()===renderedSubtitle)return;\n  }catch(_){}\n  requestRender(desired,true,true);\n}\ndocument.addEventListener('visibilitychange',recoverVisibility);\nwindow.addEventListener('resize',recoverVisibility);\nwindow.addEventListener('obsSourceVisibleChanged',e=>{\n  if(e.detail&&e.detail.visible===false)return;\n  recoverVisibility();\n});\nwindow.addEventListener('obsSourceActiveChanged',e=>{\n  if(e.detail&&e.detail.active===false)return;\n  recoverVisibility();\n});\n// Settings management: export the original editor fields, not the active profile's overrides.\nconst settingsKeys = Object.keys(defaults);\nconst own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);\nfunction snapshot() {\n  const result = {};\n  for (const k of settingsKeys) result[k] = rawFields && own(rawFields,k) ? rawFields[k] : defaults[k];\n  result.widgetName = defaults.widgetName;\n  return result;\n}\nfunction exportSettings() {\n  const json = JSON.stringify({schemaVersion:1, widgetVersion:'1.7.8', exportedAt:new Date().toISOString(), settings:snapshot()},null,2);\n  console.log('[IRL Title] SETTINGS EXPORT\\n'+json);\n  try {\n    const url=URL.createObjectURL(new Blob([json],{type:'application/json'}));\n    const link=document.createElement('a'); link.href=url; link.download='IRL_Title_Settings.json';\n    document.body.appendChild(link); link.click(); link.remove();\n    setTimeout(()=>URL.revokeObjectURL(url),1000);\n  } catch(error) { console.warn('[IRL Title] Copy JSON from console.',error); }\n}\nasync function importSettings() {\n  if(importing||recoveryBusy||publishing)throw Error('Settings operation already running');\n  importing=true;\n  try{\n  const status=await SE_API.getOverlayStatus();\n  if(role!=='master' || !status.isEditorMode||!contextReady||editorSync||publishing) throw Error('Import requires a settled master editor');\n  const importEpoch=epoch;\n  const parsed=JSON.parse(String(rawFields.settingsJson || ''));\n  const source=parsed && own(parsed,'settings') ? parsed.settings : parsed;\n  if(parsed && own(parsed,'schemaVersion') && parsed.schemaVersion!==1) throw Error('Unsupported settings schema');\n  if(!source || typeof source!=='object' || Array.isArray(source)) throw Error('Expected a settings object');\n  const changes=[];\n  for(const k of settingsKeys) {\n    if(k==='widgetName' || !own(source,k)) continue;\n    let v=source[k]; const expected=defaults[k];\n    if(k==='seasonUrl'||/GraphicUrl$/.test(k)) {\n      if(typeof v!=='string' && !Array.isArray(v) && !(v && typeof v.url==='string')) throw Error('Invalid seasonal image');\n    } else if(typeof expected==='number') {\n      if((typeof v!=='number' && typeof v!=='string') || String(v).trim()==='' || !Number.isFinite(Number(v))) throw Error('Invalid number: '+k);\n      v=Number(v);\n    } else if(typeof expected==='boolean') {\n      if(typeof v!=='boolean' && ![0,1,'0','1','true','false','on'].includes(v)) throw Error('Invalid checkbox: '+k);\n      v=[true,1,'1','true','on'].includes(v);\n    } else if(typeof v!=='string') throw Error('Invalid text: '+k);\n    changes.push([k,v]);\n  }\n  if(!changes.length) throw Error('No recognised settings');\n  await backupSnapshot('Before import',snapshot());\n  if(importEpoch!==epoch)throw Error('Fields changed during backup; retry import');\n  console.log('[IRL Title] PRE-IMPORT BACKUP\\n'+JSON.stringify(snapshot(),null,2));\n  // Batch field changes without reloading between individual fields.\n  invalidateBuffers();\n  for(const [k,v] of changes) SE_API.setField(k,v,false);\n  SE_API.setField('settingsJson','',true);\n  console.log('[IRL Title] Import requested. Verify fields, then click Save.');\n  }finally{importing=false;}\n}\n// Shared configuration: master writes only on explicit editor button.\nconst STORE_KEY = 'IRLTitleConfigV173Test';\nlet configSource='editor';\nlet configCacheKey=null;\nfunction cacheConfig(record){if(!configCacheKey)return;try{localStorage.setItem(configCacheKey,JSON.stringify(record));}catch(e){console.warn('[IRL Resilience] Config cache unavailable',e.message);}}\nfunction readCachedConfig(){if(!configCacheKey)return null;try{const r=JSON.parse(localStorage.getItem(configCacheKey)||'null');return validRecord(r)?r:null;}catch{return null;}}\n\nconst diagnosticKeys = ['debug','testBackground','testBackgroundColor'];\nconst sharedKeys = settingsKeys.filter(k => !['widgetName','sceneProfile'].includes(k));\nconst requiredKeys = sharedKeys.filter(k => !diagnosticKeys.includes(k) && !k.startsWith('privacy')&&!/^(starting|ending|brb)Graphic/.test(k)&&!['seasonMode','seasonExternalUrl'].includes(k));\nlet role = 'master', fixedScene = 'starting';\nlet epoch = 0, pollTimer, reading = false, readAgain = false;\nlet publishing = false;\nconst validScene = v => ['starting','ending','brb','privacy'].includes(v);\nconst report = error => console.error('[IRL Title]', error);\nfunction sharedSnapshot() {\n  const all = snapshot();\n  return Object.fromEntries(sharedKeys.map(k => [k,all[k]]));\n}\nfunction validRecord(record) {\n  return record && record.schemaVersion === 1 &&\n    typeof record.publishId === 'string' && record.settings &&\n    requiredKeys.every(k => own(record.settings,k));\n}\nasync function publish() {\n  if(role !== 'master' || publishing || recoveryBusy || importing) return;\n  if(!contextReady||editorSync)throw Error('Contextual fields are synchronising; wait for field reload before publishing');\n  publishing = true;\n  try {\n    const status = await SE_API.getOverlayStatus();\n    if(role !== 'master' || !status.isEditorMode) throw Error('Publish only from master editor');\n    const publishEpoch=epoch;\n    const previous=await bounded(SE_API.store.get(STORE_KEY),'Read previous publication');\n    if(previous){if(!validRecord(previous))throw Error('Previous publication is invalid; publish stopped');await backupSnapshot('Previous publication',{...defaults,...previous.settings,sceneProfile:snapshot().sceneProfile});}\n    if(publishEpoch!==epoch)throw Error('Fields changed during backup; retry publish');\n    const record = {schemaVersion:1, widgetVersion:'1.7.8',\n      publishId: Date.now()+'-'+Math.random().toString(36).slice(2),\n      publishedAt:new Date().toISOString(), settings:sharedSnapshot()};\n    SE_API.store.set(STORE_KEY,record);\n    for(let i=0;i<5;i++) {\n      await delay(600);\n      const saved = await bounded(SE_API.store.get(STORE_KEY),'Publish verification');\n      if(validRecord(saved) && saved.publishId===record.publishId && diagnosticKeys.every(k=>own(saved.settings,k))) {\n        console.log('[IRL Title] PUBLISH VERIFIED',record.publishedAt);\n        return;\n      }\n    }\n    throw Error('Publish not confirmed; check store before retrying');\n  } finally { publishing=false; }\n}\nasync function refreshShared() {\n  if(role==='master') return;\n  if(reading) {readAgain=true;return;}\n  reading=true;\n  const id=epoch;\n  try {\n    const record=await bounded(SE_API.store.get(STORE_KEY),'Shared settings');\n    if(id!==epoch || role==='master') return;\n    if(!validRecord(record)) throw Error('No valid published configuration; waiting for master');\n    configSource='shared store';cacheConfig(record);\n    // Old V1.4/1.4.1 records did not publish diagnostics. Default to transparent.\n    const fields={...defaults,...record.settings,sceneProfile:fixedScene};\n    const sig=signature(fields);\n    if(sig!==requestedSignature){\n      console.log('[IRL Title] Received relevant configuration:',fixedScene,record.publishedAt);\n      requestRender(fields);\n    }\n  } catch(error) { if(id===epoch){report(error);if(configSource==='shared store')configSource='last published memory';if(!desired){const cached=readCachedConfig();if(cached){configSource='cached';requestRender({...defaults,...cached.settings,sceneProfile:fixedScene});console.warn('[IRL Resilience] Using cached publication',cached.publishedAt);}else{configSource='emergency defaults';requestRender({...defaults,sceneProfile:fixedScene,debug:false,testBackground:false});console.warn('[IRL Resilience] No cached publication; using defaults');}}} }\n  finally {\n    reading=false;\n    if(readAgain) {readAgain=false;refreshShared();}\n  }\n}\n\n/* Native contextual fields POC. Persisted owner tags prevent cross-profile writes. */\nconst editorMap={editorMainTitle:'MainTitle',editorSubtitle:'Subtitle',editorOffset:'Offset',editorShowLive:'LiveShow',editorSubtitleMode:'SubtitleMode',editorAlignment:'Align',editorMargin:'Margin',editorShowMain:'MainShow',editorShowSub:'SubShow',editorShowGraphic:'SeasonShow',editorGraphicMode:'GraphicMode',editorGraphicUrl:'GraphicUrl',editorGraphicExternalUrl:'GraphicExternalUrl',editorGraphicWidth:'GraphicWidth',editorGraphicHeight:'GraphicHeight',editorGraphicScale:'GraphicScale',editorGraphicGap:'GraphicGap',editorGraphicX:'GraphicX',editorGraphicRotation:'GraphicRotation',editorGraphicOpacity:'GraphicOpacity',editorGraphicLayer:'GraphicLayer',editorGraphicAspect:'GraphicAspect'};\nfunction canonicalKey(scene,suffix){\n  if(scene==='starting'&&suffix==='MainTitle')return 'mainTitle';\n  if(scene==='starting'&&suffix==='LiveShow')return 'liveShow';\n  if(scene==='starting'&&suffix==='Margin')return 'bottomMargin';\n  if(scene==='starting'&&suffix==='MainShow')return 'mainShow';\n  if(scene==='starting'&&suffix==='SubShow')return 'subShow';\n  if(scene==='starting'&&suffix==='SeasonShow')return 'seasonShow';\n  return scene+suffix;\n}\nfunction normalizeEditorValue(key,value){\n  if(key==='editorGraphicUrl'){\n    if(typeof value==='string'||Array.isArray(value)||(value&&typeof value.url==='string'))return value;\n    return '';\n  }\n  if(key==='editorGraphicMode')return ['shared','custom','url','emote','none'].includes(value)?value:'shared';\n  if(key==='editorGraphicLayer')return value==='behind'?'behind':'front';\n  if(key==='editorGraphicAspect')return [true,1,'true','1','on'].includes(value);\n  const limits={editorGraphicWidth:[1,1920],editorGraphicHeight:[1,1080],editorGraphicScale:[10,300],editorGraphicGap:[-500,500],editorGraphicX:[-960,960],editorGraphicRotation:[-180,180],editorGraphicOpacity:[0,100]};\n  if(limits[key]){const n=Number(value),[lo,hi]=limits[key];if(value===''||!Number.isFinite(n))throw Error('Invalid '+key);return Math.max(lo,Math.min(hi,n));}\n  if(key==='editorOffset'||key==='editorMargin'){\n    const n=Number(value);if(value===''||!Number.isFinite(n))throw Error('Invalid offset');\n    return key==='editorMargin'?Math.max(0,Math.min(600,n)):Math.max(-540,Math.min(540,n));\n  }\n  if(key.startsWith('editorShow'))return [true,1,'true','1','on'].includes(value);\n  return String(value??'');\n}\n\nconst sceneEditors=Object.fromEntries(Object.entries(editorMap).filter(([k])=>!k.startsWith('editorGraphic')));\nconst mediaEditors=Object.fromEntries(Object.entries(editorMap).filter(([k])=>k.startsWith('editorGraphic')));\nfunction mediaKey(target,suffix){return target==='shared'?'season'+suffix.slice(7):target+suffix;}\nfunction effectKey(effect){return {frost:'privacyBlurStrength',blur:'privacyBlurStrength',pixel:'privacyPixelStrength',ambient:'privacyAmbientStrength',mosaic:'privacyMosaicStrength',particles:'privacyIntensity',waves:'privacyIntensity',bokeh:'privacyIntensity'}[effect];}\nfunction contextualPlan(fields){\n  const scene=validScene(fields.sceneProfile)?fields.sceneProfile:'starting';\n  const target=fields.editorMediaTarget==='shared'?'shared':scene;\n  const effect=fields.privacyEffect||defaults.privacyEffect;\n  const fresh=fields.editorSchema!=='4';\n  const merged={...defaults,...fields}, writes=[];\n  // Preserve V1.7.7 animation intensity on first migration.\n  if(fields.editorSchema==='3'){\n    for(const k of ['privacyAmbientStrength','privacyMosaicStrength']){\n      if(own(fields,'privacyIntensity')&&Number.isFinite(Number(fields.privacyIntensity))){\n        const value=Math.max(0,Math.min(100,Number(fields.privacyIntensity)));\n        if(!own(fields,k)||fields[k]===50){merged[k]=value;if(fields[k]!==value)writes.push([k,value]);}\n      }\n    }\n  }\n  function set(k,v){if(JSON.stringify(merged[k])!==JSON.stringify(v)){merged[k]=v;writes.push([k,v]);}}\n  function sync(map,owner,next,keyFor,valid){\n    const complete=Object.keys(map).every(k=>own(fields,k));\n    if(!fresh&&valid(owner)&&complete){\n      for(const [key,suffix] of Object.entries(map)){\n        let value=normalizeEditorValue(key,fields[key]);\n        // Shared graphics cannot inherit themselves.\n        if(key==='editorGraphicMode'&&owner==='shared'&&value==='shared'){value='custom';if(next==='shared')set(key,value);}\n        set(keyFor(owner,suffix),value);\n      }\n    }\n    if(fresh||owner!==next||!complete){\n      for(const [key,suffix] of Object.entries(map))set(key,merged[keyFor(next,suffix)]);\n    }\n  }\n  sync(sceneEditors,fields.editorLoadedScene,scene,canonicalKey,validScene);\n  sync(mediaEditors,fields.editorMediaOwner,target,mediaKey,v=>v==='shared'||validScene(v));\n  const oldEffectKey=effectKey(fields.editorEffectOwner),newEffectKey=effectKey(effect);\n  if(!fresh&&oldEffectKey&&own(fields,'editorEffectStrength')){\n    const n=Number(fields.editorEffectStrength);\n    if(fields.editorEffectStrength!==''&&Number.isFinite(n))set(oldEffectKey,Math.max(0,Math.min(100,n)));\n  }\n  if(fresh||fields.editorEffectOwner!==effect||!own(fields,'editorEffectStrength'))set('editorEffectStrength',newEffectKey?merged[newEffectKey]:0);\n  set('editorLoadedScene',scene);set('editorMediaOwner',target);set('editorEffectOwner',effect);set('editorSchema','4');\n  return {merged,writes,scene};\n}\nlet editorSync=false;\nlet contextReady=false;\nasync function contextualize(fields,id){\n  try{\n    const status=await SE_API.getOverlayStatus();\n    if(id!==epoch||role!=='master')return;\n    if(!status||!status.isEditorMode||!own(fields,'editorLoadedScene')){\n      contextReady=true;requestRender(fields);return;\n    }\n    const plan=contextualPlan(fields);\n    // Render resolved values, never stale editing-buffer values from another scene.\n    rawFields=plan.merged;requestRender(plan.merged);\n    if(!plan.writes.length){\n      contextReady=true;\n      if(fields.pendingRestoreCheck){\n        try{\n          const check=JSON.parse(fields.pendingRestoreCheck);\n          const bad=Object.keys(check.values).filter(k=>canonicalJSON(plan.merged[k])!==canonicalJSON(check.values[k]));\n          if(bad.length)console.warn('[IRL Recovery] Field verification mismatch',bad);\n          else console.log('[IRL Recovery] RESTORE VERIFIED',check.description,'— Save to persist; Publish to distribute');\n          SE_API.setField('pendingRestoreCheck','',false);\n        }catch(e){console.warn('[IRL Recovery] Verification unavailable',e);}\n      }\n      return;\n    }\n    editorSync=true;\n    // Same batching mechanism as the verified import flow.\n    // The final write triggers field refresh.\n    for(let i=0;i<plan.writes.length;i++){\n      const [key,value]=plan.writes[i];\n      SE_API.setField(key,value,i===plan.writes.length-1);\n    }\n    console.log('[IRL Context] Sync requested',plan.scene,plan.writes.map(x=>x[0]));\n  }catch(e){console.error('[IRL Context] Sync failed',e);requestRender(fields);}\n  finally{if(id===epoch)editorSync=false;}\n}\n\nlet catalogueChannel='';\nfunction loadWidget(fields,channel) {\n  const cid=String(channel?.id||channel?._id||'');\n  if(/^[a-f0-9]{24}$/i.test(cid)){catalogueChannel=cid;configCacheKey='IRLTitle:staging:config:'+cid;}else{configCacheKey=null;}\n  fields=fields||{};\n  contextReady=false;\n  rawFields=JSON.parse(JSON.stringify(fields));\n  ++epoch;++revision;\n  clearInterval(pollTimer);clearInterval(timer);clearTimeout(retryTimer);\n  desired=null;rendering=false;stableStamp=null;requestedSignature='';\n  role=fields.widgetRole==='production'?'production':'master';configSource=role==='master'?'editor':'connecting';\n  fixedScene=validScene(fields.sceneProfile)?fields.sceneProfile:'starting';\n  if(fixedScene==='privacy')ensurePrivacyShield();else stopPrivacy();\n  if(role==='master'){contextualize(fields,epoch);return;}\n  hideNow();\n  const cached=readCachedConfig();if(cached){configSource='cached';requestRender({...defaults,...cached.settings,sceneProfile:fixedScene});}\n  refreshShared();\n  pollTimer=setInterval(refreshShared,15000);\n}\n\nconst RECOVERY_KEY=STORE_KEY+'Recovery';\nconst privacyReset={\"privacyEffect\":\"frost\",\"privacyPalette\":\"auto\",\"privacyBlurStrength\":32,\"privacyPixelStrength\":65,\"privacyPhotoWidth\":200,\"privacyPhotoRadius\":50,\"privacyBrightness\":85,\"privacyLighting\":\"auto\",\"privacyTreatment\":\"natural\",\"privacyWeather\":\"neutral\",\"privacyColors\":10,\"privacySpeed\":20,\"privacyIntensity\":50,\"privacyAmbientStrength\":50,\"privacyMosaicStrength\":50,\"privacyTile\":56,\"privacyMotion\":\"organic\",\"privacyParticles\":false,\"privacySolidColor\":\"#171717\"};\nconst retainedAccount=['privacyTwitch','location','showDate','zoneMode','manualZone','dateFormat','dateLocale','separator'];\nlet recoveryBusy=false,importing=false;\nfunction invalidateBuffers(){\n  for(const k of ['editorSchema','editorLoadedScene','editorMediaOwner','editorEffectOwner'])SE_API.setField(k,'',false);\n}\n// Independent slots avoid growing a single recovery object.\nconst slotKey=i=>'IRLTitleTestBackup'+i;\nfunction canonicalJSON(v){\n  if(v===null||typeof v!=='object')return JSON.stringify(v);\n  if(Array.isArray(v))return '['+v.map(canonicalJSON).join(',')+']';\n  return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonicalJSON(v[k])).join(',')+'}';\n}\nasync function historyRead(){\n  const slots=await Promise.all(Array.from({length:5},(_,i)=>bounded(SE_API.store.get(slotKey(i)),'Read recovery slot '+i)));\n  return slots.map((entry,slot)=>({entry,slot})).filter(({entry})=>entry&&entry.id&&entry.settings&&typeof entry.settings==='object').map(({entry,slot})=>({...entry,slot})).sort((a,b)=>b.at.localeCompare(a.at)||b.id.localeCompare(a.id));\n}\nasync function backupSnapshot(reason,settings){\n  const entries=await historyRead();\n  const used=new Set(entries.map(e=>e.slot));\n  const slot=entries.length<5?Array.from({length:5},(_,i)=>i).find(i=>!used.has(i)):entries[entries.length-1].slot;\n  const entry={id:Date.now()+'-'+Math.random().toString(36).slice(2),at:new Date().toISOString(),reason,settings:JSON.parse(JSON.stringify(settings))};\n  const key=slotKey(slot);\n  console.log('[IRL Recovery] Writing',key,'JSON bytes',new TextEncoder().encode(JSON.stringify(entry)).length);\n  await Promise.resolve(SE_API.store.set(key,entry));\n  for(let i=0;i<8;i++){\n    await delay(750);\n    const verified=await bounded(SE_API.store.get(key),'Verify recovery slot');\n    if(verified&&verified.id===entry.id){\n      if(canonicalJSON(verified.settings)===canonicalJSON(entry.settings)){\n        console.log('[IRL Recovery] BACKUP VERIFIED',entry.at,reason);return entry;\n      }\n      console.warn('[IRL Recovery] Snapshot content mismatch',key);\n    }else console.log('[IRL Recovery] Awaiting slot',key,'attempt',i+1,verified==null?'missing':'different ID');\n  }\n  throw Error('Recovery backup not verified; operation cancelled');\n}\nasync function editorGuard(){\n  const id=epoch,status=await SE_API.getOverlayStatus();\n  if(id!==epoch||role!=='master'||!status||!status.isEditorMode||!contextReady||editorSync||publishing||importing)throw Error('Wait for contextual fields to settle');\n  return id;\n}\nfunction applyCanonical(values,description='Settings reset'){\n  invalidateBuffers();\n  const changes=Object.entries(values).filter(([k])=>k!=='widgetName'&&settingsKeys.includes(k));\n  contextReady=false;\n  SE_API.setField('pendingRestoreCheck',JSON.stringify({description,values:Object.fromEntries(changes)}),false);\n  for(const [k,v] of changes)SE_API.setField(k,v,false);\n  SE_API.setField('confirmReset',false,true);\n}\nasync function resetGroup(group){\n  if(recoveryBusy||importing||publishing)throw Error('Settings operation already running');\n  const id=await editorGuard();\n  let values={};\n  if(group==='privacy')values={...privacyReset};\n  else{\n    const target=rawFields.editorMediaTarget==='shared'?'shared':rawFields.sceneProfile;\n    if(!validScene(target)&&target!=='shared')throw Error('Invalid graphic target');\n    for(const [k,v] of Object.entries(graphicTransforms))values[mediaKey(target,'Graphic'+k)]=v;\n  }\n  if(id!==epoch)return;\n  console.log('[IRL Title] PRE-RESET BACKUP',JSON.stringify(snapshot(),null,2));\n  applyCanonical(values);\n}\nasync function recoveryAction(action){\n  if(recoveryBusy||importing||publishing)throw Error('Settings operation already running');\n  recoveryBusy=true;\n  try{\n    const id=await editorGuard();\n    if(action==='list'){\n      const history=await historyRead();\n      console.log('[IRL Recovery] Available backups ('+history.length+'/5)');console.table(history.map(({at,reason},i)=>({Backup:i+1,Date:new Date(at).toLocaleString(),Reason:reason})));return;\n    }\n    if(action==='restore'||action==='undoReset'){\n      const history=await historyRead();\n      const idx=Math.max(1,Math.min(5,Math.floor(Number(rawFields.recoveryIndex)||1)))-1;\n      const entry=action==='undoReset'?history.find(e=>['Before global reset','Before factory reset'].includes(e.reason)):history[idx];\n      if(!entry)throw Error(action==='undoReset'?'No pre-reset backup remains in the five-snapshot history':'No recovery snapshot at selected position');\n      await backupSnapshot('Before recovery restore',snapshot());\n      if(id!==epoch)throw Error('Fields changed during recovery; retry');\n      applyCanonical({...defaults,...entry.settings},'Restore '+entry.reason);return;\n    }\n    if(![true,1,'true','1','on'].includes(rawFields.confirmReset)){console.warn('[IRL Recovery] Enable reset first. No settings changed.');return;}\n    const before=snapshot();\n    await backupSnapshot(action==='factory'?'Before factory reset':'Before global reset',before);\n    if(id!==epoch)throw Error('Fields changed during backup; retry reset');\n    const values={...defaults,...privacyReset};\n    if(action==='global')for(const k of retainedAccount)values[k]=before[k];\n    applyCanonical(values,action==='factory'?'Factory reset':'Global reset');\n  }finally{recoveryBusy=false;}\n}\nwindow.addEventListener('onEventReceived',e=>{\n  const detail=e.detail||{},event=detail.event||{};\n  if(detail.listener==='kvstore:update') {\n    if(event.data && event.data.key==='customWidget.'+STORE_KEY) refreshShared();\n    return;\n  }\n  if(role!=='master' || !rawFields) return;\n  if(detail.listener!=='widget-button' && event.listener!=='widget-button') return;\n  if(event.field==='refreshPrivacyThumbnail'){\n    if(privacyState)privacyState.refresh('manual master diagnostic');\n    else console.warn('[IRL Privacy] Select Privacy mode in Scene selection first');\n  }\n  if(event.field==='browseEmotes'){\n    // channel ID comes from the onWidgetLoad event, never embedded in public files.\n    const url='https://cliffcreates.github.io/irl-title-overlay/releases/emotes-1.7.8.html'+(catalogueChannel?'?channel='+encodeURIComponent(catalogueChannel):'');\n    console.log('[IRL Media] Browse emotes:',url);\n    try{const popup=window.open(url,'_blank','noopener,noreferrer');if(!popup)console.log('[IRL Media] If no tab opened, use the console URL');}\n    catch(e){console.warn('[IRL Media] Popup unavailable; use the console URL');}\n  }\n  if(event.field==='exportSettings') exportSettings();\n  if(event.field==='importSettings') importSettings().catch(report);\n  if(event.field==='publishSettings') publish().catch(report);\n  if(event.field==='resetPrivacy')resetGroup('privacy').catch(report);\n  if(event.field==='resetGraphic')resetGroup('graphic').catch(report);\n  if(event.field==='resetGlobal')recoveryAction('global').catch(report);\n  if(event.field==='resetFactory')recoveryAction('factory').catch(report);\n  if(event.field==='undoReset')recoveryAction('undoReset').catch(report);\n  if(event.field==='restoreRecovery')recoveryAction('restore').catch(report);\n  if(event.field==='listRecovery')recoveryAction('list').catch(report);\n});\nwindow.IRLTitleEngine = Object.freeze({version:'1.7.8.1', load:loadWidget});\n})();\n";
const key='IRLTitle:staging:engine:1.7.8.1';
let fields=null,channel=null,boot=null,sequence=0,cover=null;
function embeddedBoot(){
/* IRL Title Overlay V1.7.8.1 (Jost) */
(() => {
"use strict";
if (window.IRLTitleEngine) return;
const defaults = {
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
  return JSON.stringify(keys.map(k=>v[k]).concat(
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
  $('debugText').textContent=`V1.7.8.1 | 1920×1080 | Scene: ${activeScene} (${sceneSource}) | ${alignment} ${offset}px | ${zoneStatus} | Font: ${fontStatus}${left<96||right>1824||top<54||anchorBottom>1026?' | TITLE OUTSIDE SAFE AREA':''}`;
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
      fontStatus='system fallback';
      if(fontLink)fontLink.remove();
      fontLink=null;fontPromise=null;fontHref=null;
      console.warn('[IRL Resilience] Web font unavailable; using system fallback.',error);
    }
    return id===revision;
  }
}
// V1.7.8: hidden layout validation and visibility recovery.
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
  c.style.cssText='width:100%;height:100%;display:block;';shield.appendChild(c);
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
    const lines=[base+' | Engine: '+(window.IRLTitleBootSource||'remote')+' | Config: '+configSource,'Session '+session+' | Requests '+captures+(capturedAt?' | Captured '+new Date(capturedAt).toISOString().slice(11,19)+' UTC':''),'Privacy source: '+sourceState+detail];
    const stamp=JSON.stringify(lines);
    if(el.getAttribute('data-irl-debug')===stamp&&el.children.length===3)return;
    el.textContent='';
    const x='110';el.setAttribute('x',x);el.setAttribute('y','86');
    for(let i=0;i<lines.length;i++){const span=document.createElementNS(svgNS,'tspan');span.setAttribute('x',x);span.setAttribute('dy',i===0?'0':'1.35em');span.textContent=lines[i];el.appendChild(span);}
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
  let latest=null, session=1, captures=0, capturedAt=null, suspended=false, fadeStart=null, transitionFrom=null;
  function discardCapture(){
    clearTimeout(timeout);
    if(pending){pending.onload=pending.onerror=null;pending.removeAttribute('src');pending=null;}
    attempted=false;extracted=null;frozenFrame=null;photo=null;photoCache=null;photoKey='';capturedName='';capturedAt=null;fadeStart=null;transitionFrom=null;
  }
  function lifecycle(active,reason){
    if(!alive)return;
    if(!active){
      if(suspended)return;
      suspended=true;discardCapture();
      if(latest){colors=getColors(latest);draw(phase);}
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
    draw(phase);
    if(transitionFrom&&fadeStart!==null){
      const t=Math.min(1,(performance.now()-fadeStart)/300);
      if(t<1){ctx.globalAlpha=1-t;ctx.drawImage(transitionFrom,0,0,640,360);ctx.globalAlpha=1;}
      else{transitionFrom=null;fadeStart=null;}
    }
  }
  function tick(n){
    if(!alive)return;
    if(n-last>=1000/15){const delta=Math.min(100,n-prev);prev=n;last=n;if(settings.motion!=='static')phase+=delta/1000*settings.speed/20;
      try{drawFrame();paintStatus();}catch(e){console.warn('[IRL Privacy] Animation stopped; opaque fallback retained',e);c.style.display='none';return;}
    }
    raf=requestAnimationFrame(tick);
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
    attempted=true;capturedName=name;capturedDetail=settings.detail;captures++;status('Loading Twitch thumbnail — session '+session+', request '+captures);
    const im=new Image();pending=im;im.crossOrigin='anonymous';
    function finish(){clearTimeout(timeout);im.onload=im.onerror=null;im.removeAttribute('src');pending=null;}
    timeout=setTimeout(()=>{finish();status('Environmental fallback: timeout');},12000);
    im.onerror=()=>{finish();status('Environmental fallback: thumbnail unavailable or CORS blocked');};
    im.onload=()=>{
      if(!alive||suspended||pending!==im){finish();return;}
      try{
        // Reject clearly non-preview dimensions and uniform/near-uniform placeholders.
        // A normal-looking offline image cannot be reliably identified without a live-status API.
        if(im.naturalWidth<160||im.naturalHeight<90||Math.abs(im.naturalWidth/im.naturalHeight-16/9)>.15)throw Error('Unexpected thumbnail dimensions');
        var s=document.createElement("canvas");s.width=48;s.height=27;var sc=s.getContext("2d",{willReadFrequently:true});sc.drawImage(im,0,0,48,27);var d=sc.getImageData(0,0,48,27).data,bins={};for(var i=0;i<d.length;i+=4){var r=d[i],g=d[i+1],b=d[i+2],k=[r>>5,g>>5,b>>5].join(","),v=bins[k]||(bins[k]={n:0,r:0,g:0,b:0});v.n++;v.r+=r;v.g+=g;v.b+=b;}const counts=Object.values(bins).map(v=>v.n);
        if(likelyOfflinePlaceholder(d))throw Error('Likely Twitch offline placeholder');
        if(counts.length<2||Math.max(...counts)>=48*27*.995)throw Error('Uniform thumbnail / possible placeholder');
        transitionFrom=document.createElement('canvas');transitionFrom.width=640;transitionFrom.height=360;
        transitionFrom.getContext('2d',{alpha:false}).drawImage(c,0,0);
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
    if(attempted&&name!==capturedName)discardCapture();
    if(settings.palette==='fixed')status('Fixed Ambient palette');
    else if(settings.palette==='environment')status('Environmental palette selected');
    else if(!name)status('Environmental fallback: no valid Twitch channel');
    else if(extracted)status('Twitch palette frozen ('+Math.min(settings.count,extracted.length)+' colours)');
    colors=getColors(v);rebuildPhoto();if(photo)status('Twitch processed bitmap frozen');draw(phase);
    if(!suspended&&!attempted&&settings.mode!=='solid'&&settings.palette==='auto'&&/^[a-z0-9_]{1,25}$/.test(name))capture(name);
    if(!raf)raf=requestAnimationFrame(tick);paintStatus();
  }
  return {update,lifecycle,refresh,stop(){alive=false;cancelAnimationFrame(raf);discardCapture();c.remove();}};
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
  if(v.sceneProfile!=='privacy'){stopPrivacy();return;}
  const shield=ensurePrivacyShield();
  try{if(!privacyState){privacyState=makePrivacy(shield);updatePrivacyActivation('initial visibility');}privacyState.update(v);}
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
  const json = JSON.stringify({schemaVersion:1, widgetVersion:'1.7.8', exportedAt:new Date().toISOString(), settings:snapshot()},null,2);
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
let configCacheKey=null;
function cacheConfig(record){if(!configCacheKey)return;try{localStorage.setItem(configCacheKey,JSON.stringify(record));}catch(e){console.warn('[IRL Resilience] Config cache unavailable',e.message);}}
function readCachedConfig(){if(!configCacheKey)return null;try{const r=JSON.parse(localStorage.getItem(configCacheKey)||'null');return validRecord(r)?r:null;}catch{return null;}}

const diagnosticKeys = ['debug','testBackground','testBackgroundColor'];
const sharedKeys = settingsKeys.filter(k => !['widgetName','sceneProfile'].includes(k));
const requiredKeys = sharedKeys.filter(k => !diagnosticKeys.includes(k) && !k.startsWith('privacy')&&!/^(starting|ending|brb)Graphic/.test(k)&&!['seasonMode','seasonExternalUrl'].includes(k));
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
    const record = {schemaVersion:1, widgetVersion:'1.7.8',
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
    configSource='shared store';cacheConfig(record);
    // Old V1.4/1.4.1 records did not publish diagnostics. Default to transparent.
    const fields={...defaults,...record.settings,sceneProfile:fixedScene};
    const sig=signature(fields);
    if(sig!==requestedSignature){
      console.log('[IRL Title] Received relevant configuration:',fixedScene,record.publishedAt);
      requestRender(fields);
    }
  } catch(error) { if(id===epoch){report(error);if(configSource==='shared store')configSource='last published memory';if(!desired){const cached=readCachedConfig();if(cached){configSource='cached';requestRender({...defaults,...cached.settings,sceneProfile:fixedScene});console.warn('[IRL Resilience] Using cached publication',cached.publishedAt);}else{configSource='emergency defaults';requestRender({...defaults,sceneProfile:fixedScene,debug:false,testBackground:false});console.warn('[IRL Resilience] No cached publication; using defaults');}}} }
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
  const cid=String(channel?.id||channel?._id||'');
  if(/^[a-f0-9]{24}$/i.test(cid)){catalogueChannel=cid;configCacheKey='IRLTitle:staging:config:'+cid;}else{configCacheKey=null;}
  fields=fields||{};
  contextReady=false;
  rawFields=JSON.parse(JSON.stringify(fields));
  ++epoch;++revision;
  clearInterval(pollTimer);clearInterval(timer);clearTimeout(retryTimer);
  desired=null;rendering=false;stableStamp=null;requestedSignature='';
  role=fields.widgetRole==='production'?'production':'master';configSource=role==='master'?'editor':'connecting';
  fixedScene=validScene(fields.sceneProfile)?fields.sceneProfile:'starting';
  if(fixedScene==='privacy')ensurePrivacyShield();else stopPrivacy();
  if(role==='master'){contextualize(fields,epoch);return;}
  hideNow();
  const cached=readCachedConfig();if(cached){configSource='cached';requestRender({...defaults,...cached.settings,sceneProfile:fixedScene});}
  refreshShared();
  pollTimer=setInterval(refreshShared,15000);
}

const RECOVERY_KEY=STORE_KEY+'Recovery';
const privacyReset={"privacyEffect":"frost","privacyPalette":"auto","privacyBlurStrength":32,"privacyPixelStrength":65,"privacyPhotoWidth":200,"privacyPhotoRadius":50,"privacyBrightness":85,"privacyLighting":"auto","privacyTreatment":"natural","privacyWeather":"neutral","privacyColors":10,"privacySpeed":20,"privacyIntensity":50,"privacyAmbientStrength":50,"privacyMosaicStrength":50,"privacyTile":56,"privacyMotion":"organic","privacyParticles":false,"privacySolidColor":"#171717"};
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
  if(role!=='master' || !rawFields) return;
  if(detail.listener!=='widget-button' && event.listener!=='widget-button') return;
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
window.IRLTitleEngine = Object.freeze({version:'1.7.8.1', load:loadWidget});
})();

}
function install(source,label){
  if(source!==EMBEDDED)throw Error('Renderer differs from approved release');
  window.IRLTitleBootSource=label;
  // Execute the approved bundled source directly, avoiding inline script injection restrictions.
  embeddedBoot();
  if(window.IRLTitleEngine?.version!=='1.7.8.1')throw Error('Renderer initialization failed');
}
async function start(){
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),3500);
  try{
    const response=await fetch(URL_ENGINE,{signal:controller.signal,cache:'no-cache',credentials:'omit'});
    if(!response.ok)throw Error('HTTP '+response.status);
    const source=await response.text();
    install(source,'remote verified');
    try{localStorage.setItem(key,source);}catch(e){console.warn('[IRL Resilience] Engine cache unavailable',e.message);}
  }catch(e){
    console.warn('[IRL Resilience] Remote renderer unavailable',e.message);
    if(!window.IRLTitleEngine){
      let cached=null;try{cached=localStorage.getItem(key);}catch{}
      if(cached===EMBEDDED)install(cached,'cached verified');
      else install(EMBEDDED,'embedded');
    }
  }finally{clearTimeout(timer);}
}
function shield(){
  if(fields?.sceneProfile==='privacy'&&!cover){
    cover=document.createElement('div');
    cover.style.cssText='position:absolute;inset:0;background:#171717;z-index:2147483647;pointer-events:none';
    document.body.appendChild(cover);
  }else if(fields?.sceneProfile!=='privacy'&&cover){cover.remove();cover=null;}
}
window.addEventListener('onWidgetLoad',async event=>{
  const id=++sequence;
  fields=JSON.parse(JSON.stringify(event.detail?.fieldData||{}));channel=event.detail?.channel||null;
  shield();
  try{
    if(!boot)boot=start();
    await boot;
    if(id!==sequence)return;
    window.IRLTitleEngine.load(fields,channel);
    if(cover){
      // The engine creates its own shield synchronously for Privacy.
      if(document.getElementById('privacyShield')){cover.remove();cover=null;}
    }
    console.log('[IRL Title] Remote engine ready:',window.IRLTitleEngine.version,'| source:',window.IRLTitleBootSource);
  }catch(e){console.error('[IRL Resilience] Renderer unavailable',e);shield();}
});
})();