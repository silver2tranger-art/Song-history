(function(){
const G=window.inkAtlas,{plates,marks,labels}=window.periodMaps;
const pt=([lon,lat])=>{const deg=Math.PI/180,r0=Math.cos(35*deg)/(.56*deg),r=r0+35-lat,t=(lon-110)*deg*.56;return [818+34.4*r*Math.sin(t),515+30*(r*Math.cos(t)-r0)]};
const tag=(s,props,v='')=>'<'+s+' '+Object.entries(props).map(([k,p])=>k+'="'+p+'"').join(' ')+'>'+v+'</'+s+'>';
const gp=(x,y,k,v,extra={})=>tag('g',{transform:`translate(${x} ${y}) scale(${k})`,...extra},v);
const line=(d,color,w,attr='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attr}/>`;
function type(x,y,t,s,style,extra=''){return `<text x="${x}" y="${y}" class="${style}" font-size="${s}" ${extra} text-anchor="middle" dominant-baseline="central">${t}</text>`}
const defs=`<defs>
 <linearGradient id="ocean" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#cce0d9"/><stop offset=".60" stop-color="#a7cbcb"/><stop offset="1" stop-color="#8cb8bf"/></linearGradient>
 <radialGradient id="paper"><stop stop-color="#f9efd9"/><stop offset=".75" stop-color="#efe4ca"/><stop offset="1" stop-color="#e6d7b7"/></radialGradient>
 <linearGradient id="vanish" gradientUnits="userSpaceOnUse" x1="42" y1="0" x2="514" y2="0"><stop stop-color="white" stop-opacity="0"/><stop offset=".36" stop-color="white" stop-opacity=".05"/><stop offset="1" stop-color="white"/></linearGradient>
 <mask id="east" maskUnits="userSpaceOnUse" x="-600" y="-480" width="3000" height="2000"><rect x="-600" y="-480" width="3000" height="2000" fill="url(#vanish)"/></mask>
 <path id="mainland" d="${G.land}"/><clipPath id="dry"><use href="#mainland"/></clipPath>
 <pattern id="grain" patternUnits="userSpaceOnUse" width="210" height="210"><image href="${G.grain}" width="210" height="210"/></pattern>
 <linearGradient id="fadeRiver" gradientUnits="userSpaceOnUse" x1="895" x2="955"><stop stop-color="#518589"/><stop offset="1" stop-color="#518589" stop-opacity="0"/></linearGradient>
 </defs>`;
const textRules=`.inkWorld{isolation:isolate;background:#ede1c5}.inkWorld text{font-weight:400;letter-spacing:0;paint-order:stroke fill;stroke-linejoin:round;pointer-events:none}
.inkWorld .kingdom{font-family:STKaiti,KaiTi,"华文楷体",serif;fill:#30291f;stroke:#fff1d6cc;stroke-width:.07em;font-weight:600}
.inkWorld .seat{font-family:STZhongsong,SimSun,serif;fill:#382a1e;stroke:#fff2d7de;stroke-width:.16em;font-weight:500}
.inkWorld .known{font-family:STZhongsong,SimSun,serif;fill:#174c5a;stroke:#fff2d7dc;stroke-width:.17em}
.inkWorld .prov{font-family:"Microsoft YaHei",sans-serif;fill:#355c6a;stroke:#fff4d9c9;stroke-width:.185em}
.inkWorld .seaName{font-family:STKaiti,KaiTi,serif;stroke:none;fill:#386068;letter-spacing:.34em}
.inkWorld .spot{font-family:STZhongsong,SimSun,serif;stroke:#fff1d9;stroke-width:.18em;fill:#8a3925}
.inkWorld .notePlace{font-family:STKaiti,KaiTi,serif;fill:#4c5e52;stroke:#fff4d6c7;stroke-width:.14em}
.inkWorld .inkChart [data-track],.inkWorld [data-extra]{cursor:pointer;pointer-events:auto}
.inkWorld .inkChart [data-track]:hover,.inkWorld [data-extra]:hover{filter:brightness(1.045) saturate(1.1)}
.inkWorld .power{cursor:pointer;pointer-events:all}
.inkWorld .power:focus-visible text,.inkWorld .power:hover text{fill:#88331e;text-decoration:underline}
.inkWorld .woodcut{font-family:STKaiti,KaiTi,serif;font-weight:600;fill:#34291d}
.inkWorld .sidenote{font-family:STZhongsong,SimSun,serif;fill:#54452d}
.inkWorld .yearnum{font-family:Georgia,serif;fill:#913c2b}
.inkWorld .rednote{font-family:STZhongsong,SimSun,serif;fill:#913c2b}
.inkWorld .greenNote{font-family:STZhongsong,SimSun,serif;fill:#204e58}`;
// The scrollable view extends beyond the fixed-size plates. Fade the
// clipped edge of the source data into paper, never into a false coastline.
function margins(){
 const gradients=[
  ['west',-365,0,-680,0],['north',0,-81,0,-340],
  ['east',1660,0,1980,0],['south',0,1065,0,1195]
 ];
 return gradients.map(([id,x1,y1,x2,y2])=>
  `<defs><linearGradient id="end-${id}" gradientUnits="userSpaceOnUse" x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}"><stop stop-color="#e9dfc8" stop-opacity="0"/><stop offset="1" stop-color="#e9dfc8"/></linearGradient></defs>
   <rect x="-4200" y="-3000" width="9200" height="7200" fill="url(#end-${id})"/>`
 ).join('');
}
function initialize(svg,interactive=false){
 svg.classList.add('inkWorld');
 svg.innerHTML=`<style>${textRules}</style>${defs}
 <rect x="-3700" y="-2000" height="5000" width="7000" fill="#e9dfc8"/>
 <rect x="-700" y="-530" width="3200" height="2400" fill="url(#ocean)"/>
 <use href="#mainland" fill="url(#paper)" stroke="#6c8780" stroke-width="8" stroke-opacity=".14"/>
 <g clip-path="url(#dry)" id="boundaries" class="inkChart"></g>
 <g pointer-events="none"><path d="${G.lakes}" fill="#89b5b8" stroke="#5b8280" stroke-width=".6" opacity=".78"/>
 <path id="westernWater" d="${G.wLakes}" fill="#8fb9ba" stroke="#678d8c" stroke-width=".6" opacity=".8"/>
 <rect x="-700" y="-530" width="3200" height="2400" fill="url(#grain)" opacity=".11" style="mix-blend-mode:hard-light"/>
 <image href="${G.texture}" width="1620" height="1080" opacity=".23" style="mix-blend-mode:hard-light"/>
 <g clip-path="url(#dry)">${line(G.minor,'#56898d',1.12,'opacity=".52"')}
 ${line(G.yangtze,'#fff3d7',2.78,'opacity=".44"')}${line(G.yangtze,'#518589',1.82,'opacity=".78"')}
 <g id="mainWater">${line(G.rivers,'#fff3d7',2.78,'opacity=".44"')}${line(G.rivers,'#518589',1.82,'opacity=".78"')}</g>
 <g id="riverTail">${line(G.huang,'#518589',1.8,'opacity=".78"')}</g>
 <g id="today" style="fill:none;stroke:none;display:none">${line(G.grid,'#fff8de',2.75,'stroke-dasharray="5 5" opacity=".74"')}${line(G.grid,'#355465',1.17,'stroke-dasharray="5 5" opacity=".77"')}</g>
 <g id="edges"></g></g>
 <use href="#mainland" fill="none" stroke="#546b61" stroke-width=".98"/>
 <g opacity=".88">${G.ships}</g>${interactive?margins():''}
 </g><g id="labels"></g><g id="plateFrame" pointer-events="none"></g>`;
}
function draw(svg,plate,modern){
 const $=s=>svg.querySelector('#'+s);
 if($('boundaries').dataset.plate!==String(plate.year)){
   let fills='',edges='',soft='';
   for(const id of plate.ids){
    const a=G.art[id],title=(plate.custom[id]||labels[id])[0];
    const attr=a.power?'data-track="'+a.power+'"':'data-extra="'+id+'"';
    fills+=`<path d="${a.area}" ${attr} fill="${a.color}" ${a.fade?'mask="url(#east)"':''}><title>${title} · ${plate.year} 年形势参考</title></path>`;
    if(a.fade)soft+=a.line;else edges+=a.line;
   }
   const border=d=>line(d,'#784e2b',5,'opacity=".09"')+line(d,'#fff1cc',3.68,'opacity=".85"')+line(d,'#604f40',1.52);
   $('boundaries').innerHTML=fills;
   $('boundaries').dataset.plate=plate.year;
   $('edges').innerHTML=border(edges)+(soft?'<g mask="url(#east)">'+border(soft)+'</g>':'');
   const water=$('mainWater').children;
   water[1].setAttribute('stroke',plate.year===1044?'#518589':'url(#fadeRiver)');
   water[0].style.display=plate.year===1044?'':'none';
   $('riverTail').style.display=plate.year===1044?'':'none';
   $('westernWater').style.display=plate.year===1142||plate.year===1206?'':'none';
 }
 $('today').style.display=modern?'':'none';
 svg.dataset.plate=plate.year;
 svg.dataset.modern=modern;
}
const eventMarks={
 918:[],938:['yanjing'],1005:['nan','ch'],1115:['huang'],1124:['j'],1127:['b','ying'],1214:['z','bian'],1218:['wk'],1227:['black','xLate'],1234:['cai','bian','z'],1253:['sha','er'],1279:['cliff']
};
const special={
 'dali-found':['er'],'dali-restored':['er'],'qatwan':['sa'],'shaoxing':['b'],
 'sanfengshan':['bian','cai'],'goryeo-island':['k','isle'],'xia-found':['road']
};
const site=id=>marks[id]&&pt(marks[id].slice(2,4));
const round=v=>+v.toFixed(2);
const sheet=(p)=>[1142,1206].includes(p.year)?{x:-475,y:-101,k:.781}:{x:0,y:0,k:1};
const nudge={
 甘肃:[497,355],内蒙古:[796,312],新疆:[252,318],陕西:[774,550],湖北:[905,633],河南:[886,540],四川:[594,654],辽宁:[1153,302],安徽:[1019,592],黑龙江:[1229,108],山西:[868,431],湖南:[869,746],贵州:[696,772],浙江:[1114,690],云南:[581,795],广东:[953,844],广西:[788,851],河北:[954,425],吉林:[1232,235],江苏:[1097,555],福建:[1089,771],江西:[992,731]
};
const choices={
 上海:[[1213,601],[1209,589],[1220,593]],吉林:[[1194,232],[1200,219]],
 山东:[[1075,452],[1063,467],[1055,465],[1071,448],[1049,474]],河南:[[909,540],[924,553],[933,545],[884,538]],
 宁夏:[[725,434],[726,425],[715,441]],北京:[[985,348],[985,343],[986,334],[1006,351]],天津:[[1013,380],[1016,379]],
 浙江:[[1098,696],[1107,706],[1116,696],[1111,678],[1122,675],[1096,683]],福建:[[1080,777],[1061,757],[1072,801]],
 江苏:[[1101,562],[1094,543],[1088,530]],安徽:[[1009,588],[1018,607],[1011,624]],湖北:[[909,628],[900,629],[937,613],[949,626]],
 湖南:[[862,753],[888,722],[877,734]],广东:[[962,837],[948,827]],江西:[[985,750],[982,719],[966,757]],
 新疆:[[210,332]],山西:[[875,450],[889,448]],陕西:[[782,549],[759,506],[788,496]],重庆:[[743,680],[717,667]],
 四川:[[613,650],[590,622]],贵州:[[704,772],[680,759]],云南:[[595,790],[574,792]],广西:[[792,874],[803,860],[810,887]],
 河北:[[943,425],[940,416],[949,424],[957,442],[949,422],[961,413]],辽宁:[[1133,315],[1137,284]],内蒙古:[[776,309],[775,323],[846,311]],甘肃:[[506,348],[511,356]]
};
function writeLabels(svg,p,modern,options={}){
 const {k=1,phone=false,story=null,print=false}=options;
 const year=story?.year||p.year;
 const range=options.range||[-600,-500,2200,1350];
 const factor=print?Math.min(1.15,1/k):1;
 const toWorld=(natural,min,max)=>print?natural*factor:Math.min(max,Math.max(min,natural*k))/k;
 const occupied=[...(options.blocked||[])];let html='',prov='',dots='',notes='';
 const isNear=(x,y,r=200)=>x>range[0]-r/k&&x<range[2]+r/k&&y>range[1]-r/k&&y<range[3]+r/k;
 function fits(x,y,w,h,gap=2){
   return !occupied.some(([a,b,c,d])=>Math.abs(a-x)<(w+c)/2+gap/k&&Math.abs(b-y)<(h+d)/2+gap/k);
 }
 const blocks=(x,y,w,h)=>occupied.push([x,y,w,h]);
 function words(x,y,name,size,gap,vertical,css){
   return Array.from(name).map((c,i)=>{
    const v=(size+gap)*(i-(name.length-1)/2);
    return type(round(x+(vertical?0:v)),round(y+(vertical?v:0)),c,round(size),css)
   }).join('')
 }
 const nationIds=[...p.ids].sort((a,b)=>Number(G.art[b].power!=='')-Number(G.art[a].power!==''));
 let extras=story?[...(special[story.id]||eventMarks[year]||[])]:[];
 const alt=story?.id==='qatwan'||story?.id==='xiliao-end';
 const cityList=p.cities.map(key=>{
  if(key==='j'&&year>=1153)return 'z';
  if(key==='isle'&&year>=1270)return 'k';
  if(key==='kaip'&&year>=1271)return 'shang';
  if(key==='k'&&year===1232)return 'isle';
  if(key==='z'&&year===1214)return 'bian';
  return key;
 }).filter(key=>!(year===1234&&key==='helin')&&!(year===1271&&key==='helin'));
 const critical=story?({
  'yan-yun':['yanjing'],'abaoji-khan':['b'],'liao-emperor':['b'],'song-found':['s'],'dali-found':['d'],'gwiju':['k'],'chanyuan':['s'],
  'xia-found':['x'],'qingli':['x','s'],'liao-xia-war':['x','s'],'dali-restored':['d'],'xia-jin-submission':['x'],
  'liao-end':['j'],'qatwan':['wk'],'shaoxing':['hk'],'jin-zhangzong':['z'],'xia-anquan':['xLate'],'kaixi':['hk'],
  'goryeo-military':['k'],'xiliao-end':['wk'],'dali-conquest':['d'],'kublai':['kaip','helin'],'yuan-name':['shang'],
  'yamen':['y','k']
 }[story.id]||[]):[];
 if(year===1127)cityList.splice(cityList.indexOf('s'),1);
 if(year===1005&&story&&story.id!=='chanyuan')extras=[];
 if(year===1019){for(const q of ['nan','ch'])if(cityList.includes(q))cityList.splice(cityList.indexOf(q),1)}
 if(year<918)cityList.splice(cityList.indexOf('kap'),1);
 const cityIds=Array.from(new Set([...extras,...critical,...cityList])).filter(q=>marks[q]&&isNear(...site(q),40));
 const active=cityIds.filter(n=>{
   if(print)return true;
   if(story?.id==='goryeo-island'&&k<1.36&&n==='k')return false;
   return k>=(phone?.59:.45)||((extras.includes(n)||critical.includes(n))&&(k>=.253||n==='cliff'));
 });
 const radius=toWorld(7.2,phone?3.6:4.7,8.5);
 const dotR=story?.id==='goryeo-island'&&k>=1.36?Math.min(2.65,radius):radius;
 for(const id of active){if(['er','sha','road'].includes(id))continue;const [x,y]=site(id);blocks(x,y,dotR*2,dotR*2)}
 for (const id of nationIds){
   const region=G.art[id];
   let [n,x,y,ns,vert]=p.custom[id]||labels[id];
   if(story&&year===1271&&id==='m3')n='元';
   if(story&&year<918&&id==='kr1')continue;
   if(story&&year<917&&id==='han'){n='岭南刘氏';ns=26}
   if(story&&year===1127&&id==='ns2')n='北宋旧境',ns=42;
   if(story&&year===1218&&id==='wk2')n='西辽故地',ns=43;
   if(story?.id==='dali-conquest'&&id==='ss'&&phone)x=825;
   if(!print&&!isNear(x,y,phone?0:19))continue;
   if(story?.id==='goryeo-found'&&id==='kr1'){x=1288;y=390}
   if(id==='j'&&year===1141)y=439;
   const main=!!region.power||['liang','laterJ','tang','shu','jiny','bo'].includes(id);
   const early=!print&&p.year<1000;
   if(!main&&!print&&k<(early?.276:.44)&&story?.id!=='goryeo-found')continue;
   const size=toWorld(ns,main?(phone?(k<.265?14:17):23):(phone?11:14),ns>55?(phone?35:62):ns);
   const spacing=ns>=55?size*.145:ns>=47?size*.08:0;
   const w=vert?size:(size+spacing)*n.length,h=vert?(size+spacing)*n.length:size;
   const offsets=[[0,0],[0,-h*.56],[0,h*.56],[-w*.42,0],[w*.4,0],[0,-h*.85]];
   const off=offsets.find(([dx,dy])=>fits(x+dx,y+dy,w*.96,h*.94,0));
   if(!off&&!main&&!print&&story?.id!=='goryeo-found')continue;
   if(off){x+=off[0];y+=off[1]}
   blocks(x,y,w*.95,h*.92);
   const att=region.power?`data-track="${region.power}"`:`data-extra="${id}"`;
   const hot=!print&&isNear(x,y,0)?`${att} class="power" role="button" tabindex="0" aria-label="读${n}的介绍"`:'';
   html+='<g data-region="'+id+'" '+hot+'>'+words(x,y,n,size,spacing,vert,'kingdom')+'</g>';
 }
 for(const id of active){
   let [name,now,,,dir]=marks[id];
   if(id==='j'&&year<1138)name='会宁府';
   const must=extras.includes(id)||critical.includes(id);
   const [x,y]=site(id);
   const nature=['er','sha','road'].includes(id);
   if(nature||now===name)now='';
   const event=id==='cliff'||extras.includes(id)&&(!cityList.includes(id)||id==='isle');
   const fs=toWorld(nature?19:24,phone?12:15.5,24),ns=toWorld(18,phone?10.7:12.4,18);
   if(!print&&k<.72){
     if(id==='s'){name='开封';now=''}
     if(id==='l')name='上京';
     if(id==='j')name='会宁府';
     if(id==='wk'&&phone)now='托克马克附近';
   }
   const canUse=modern&&now&&(print||must||k>(phone?.62:.49));
   const space=dotR*2.15;
   let result=null;
   for(const detail of canUse?[true,false]:[false]){
     const width=Math.max(name.length*fs,detail?(now.length+1)*ns:0),height=fs+(detail?ns*1.27:0);
     const dx=dir*(width/2+space),dy=height/2+space;
     const directions=[[dx,0],[dx,-height*.34],[dx,height*.37],[-dx,0],[0,-dy],[0,dy],[-dx,-height*.33],[-dx,height*.38],[dx,-height*.81],[dx,height*.84]];
     if(id==='k'&&year===1232)directions.unshift([dx,-height*.64]);
     if(id==='isle'&&year===1232)directions.unshift([dx,height*.62]);
     if(id==='wk')directions.unshift([width/2+space,0]);
     if(id==='cai')directions.unshift([Math.abs(dx),height*.4]);
     if(id==='ch')directions.unshift([Math.abs(dx),-height*.24]);
     if(id==='x'||id==='xLate')directions.unshift([dx-dotR,0]);
     if(id==='black')directions.unshift([dx,-height*.36]);
     if(nature)directions.unshift([0,-dy*.65]);
     if(id==='b'&&year===1127)directions.unshift([-Math.abs(dx),0]);
     for(const [u,v] of directions){
       if(!fits(x+u,y+v,width,height,1.35))continue;
       if(!print&&isNear(x,y,0)&&(x+u-width/2<range[0]-10/k||x+u+width/2>range[2]+10/k||y+v-height/2<range[1]-9/k||y+v+height/2>range[3]+12/k))continue;
       result=[x+u,y+v,width,height,detail];break
     }
     if(result)break;
   }
   if(!result&&!print&&(!must||(k<.32&&id!=='cliff')))continue;
   if(!result)result=[x+dir*(name.length*fs*.5+space),y,name.length*fs,fs,false];
   const [u,v,w,h,detail]=result;
   blocks(u,v,w,h);
   const inky=event?'#9d3926':'#483224';
   if(!nature)dots+=gp(x,y,dotR/7.2,`<circle r="7.35" fill="#fff3d9" stroke="#fff2d9" stroke-width="3.5"/><circle r="7.2" fill="#fff5db" stroke="${inky}" stroke-width="1.75"/><circle r="4.1" fill="${inky}"/>`);
   const align=u<x-1?u+w/2-name.length*fs/2:u>x+1?u-w/2+name.length*fs/2:u;
   notes+=`<g data-site="${id}">`+type(round(align),round(v-h/2+fs/2),name,round(fs),nature?'notePlace':event?'spot':'seat');
   if(detail)notes+=type(round(u),round(v+h/2-ns*.55),'今'+now.replace(/^今/,''),round(ns),'known',now==='北京'?'data-prov="北京"':'');
   notes+='</g>';
 }
 if(alt&&k>=.265){
   const fs=toWorld(26,16,28);
   const x=40,y=Math.min(87,site('wk')[1]-29/k);
   if(isNear(x,y,2)&&fits(x,y,fs*4,fs)) {
    notes+=type(x,y,'七河地区',fs,'notePlace');
    blocks(x,y,fs*4,fs);
   }
   if(story.id==='qatwan'&&k>=.38)notes+=type(-320,269,'塞尔柱',toWorld(38,19,42),'notePlace');
 }
 if(year===1115&&story&&k>=.255&&isNear(1233,108,0)){
   const sz=toWorld(42,22,45);
   const xx=1233,yy=Math.min(108,site('huang')[1]-32/k);
   notes+=`<g class="power" data-track="jin" aria-label="读金的介绍" role="button" tabindex="0">${type(xx,yy,'金初起',sz,'spot')}</g>`;blocks(xx,yy,sz*3,sz)
 }
 if(year===1124&&story&&k>=.276&&isNear(791,251,0))notes+=`<g class="power" data-track="liao" role="button" tabindex="0" aria-label="读辽的介绍">${type(791,251,'辽廷西撤',toWorld(34,16,33),'spot')}</g>`;
 if(modern)for(const [n,px,py,sz=16.5,gap=2,anchor,vertical] of G.places){
   if(!isNear(px,py,phone?1:18)||(n==='北京'&&notes.includes('data-prov="北京"')))continue;
   if(!print&&k<.325&&!['青海','新疆','黑龙江','西藏','山东','四川','福建','广东','内蒙古','云南','湖南'].includes(n))continue;
   if((['北京','天津','宁夏','香港','澳门','上海'].includes(n)&&k<(phone?.61:.49)&&!print)||(phone&&k<.48&&['河北','安徽','江苏','重庆','山西'].includes(n)))continue;
   const size=toWorld(sz,phone?11:12.6,18);
   const w=vertical?size:(size+gap)*n.length,h=vertical?size*n.length:size;
   const test=[[px,py],nudge[n],...(choices[n]||[])].filter(Boolean);
   const pos=test.find(([x,y])=>fits(x,y,w-.9,h+1,print?1.65:3));
   if(!pos)continue;
   const [x,y]=pos;
   blocks(x,y,w,h);
   if(anchor){
    const [ax,ay]=pt(anchor),end=x+(ax<x?-1:1)*(size+5);
    const d=`M${ax} ${ay}L${end+(ax<x?-9:9)} ${y}H${end}`;
    prov+=line(d,'#fff1da',2.6,'opacity=".7"')+line(d,'#355c6a',1.15)
   }
   prov+=`<g data-prov="${n}">`+words(x,y,n,size,gap,vertical,'prov')+'</g>';
 }
 for(const [x,y,name]of [[1178,466,'黄海'],[1256,733,'东海'],[1024,976,'南海']]){
  if(k<.47&&!print)continue;
  const sz=toWorld(23,13,24);
  if(fits(x,y,sz*3,sz))prov+=gp(x,y,1,type(0,0,name,sz,'seaName','transform="rotate(-7)"'))
 }
 svg.querySelector('#labels').innerHTML=prov+html+dots+notes;
}
function frame(svg,p,modern){
 const west=p.year===1142||p.year===1206;
 const [tx,ty]=west?[108,465]:[68,64];
 const late=p.year>=1227;
 let a=`<g fill="none" stroke="#705737"><rect x="15" y="15" width="1590" height="1050" stroke-width="1.3"/><rect x="21" y="21" width="1578" height="1038" stroke-width=".7"/></g>`;
 for(const [x,y,r] of [[15,15,0],[1605,15,90],[1605,1065,180],[15,1065,270]]){
   a+=`<g transform="translate(${x} ${y}) rotate(${r})" opacity=".76"><path d="M0 40H12V12H39V0M0 29H23V23H29V0" stroke="#695134" fill="none" stroke-width="1.3"/><rect x="13" y="13" width="5" height="5" fill="#695134"/></g>`
 }
 const start=tx;
 const center=(str,size,y,cls,x=start)=>type(x+size*str.length/2,y,str,size,cls);
 const num=p.year<1000?103:124;
 a+=center('公元',20,ty+22,'rednote')+type(tx+48+num*.49,ty+17,p.year,50,'yearnum')+center('年',20,ty+22,'rednote',tx+51+num);
 a+=modern?line(`M${tx+85+num} ${ty+11}v22`,'#a88e64',1.1)+center('古今对照',20,ty+22,'greenNote',tx+100+num):line(`M${tx+85+num} ${ty+22}h87`,'#9f835a',1.1);
 const size=p.title.length>=5?52:56;
 a+=center(p.title,size,ty+96,'woodcut');
 a+=gp(tx+p.title.length*size+16,ty+64,1,'<rect width="27" height="50" fill="#913c2b" rx="3"/><rect x="2.5" y="2.4" width="22" height="45" fill="none" stroke="#f4d7b4" rx="1.8"/><text x="13.5" y="21" text-anchor="middle" fill="#ffe9c1" font-size="17" font-family="KaiTi">舆</text><text x="13.5" y="41" text-anchor="middle" fill="#ffe9c1" font-size="17" font-family="KaiTi">图</text>');
 const lines=p.sub.length>18&&p.sub.includes('，')&&p.year!==1044?p.sub.split(/(?<=，)/):[p.sub];
 lines.forEach((t,i)=>a+=center(t,20,ty+154+i*32,'sidenote'));
 const ox=west?156:1242,oy=west?988:980;
 a+=gp(1515,west?912:878,west?.77:1,G.compass);
 a+=gp(ox,oy,1,`<circle r="6" fill="#fff1d1" stroke="#483426" stroke-width="1.6"/><circle r="3.6" fill="#483426"/>`+type(58,0,'都城与要地',17,'sidenote')+line('M120 0h25','#604f40',1.48)+type(191,0,'疆域示意',17,'sidenote')+(modern?line('M244 0h26','#355465',1.15,'stroke-dasharray="4 3"')+type(307,0,'今省界',17,'greenNote'):''));
 a+=type(ox+(modern?165:117),oy+36,late?'仅绘东部形势，高丽王室仍存续。':modern?'蓝灰小字标示今地名。':'仅列主要政权，疆界从略。',16.7,'greenNote');
 const {x,y,k}=sheet(p);
 svg.querySelector('#plateFrame').innerHTML=gp(x,y,1/k,a);
}
function printMap(svg,year,modern){
 const p=plates[year],{x,y,k}=sheet(p);
 if(!svg.querySelector('#mainland'))initialize(svg);
 svg.setAttribute('viewBox',[x,y,1620/k,1080/k].join(' '));
 draw(svg,p,modern);writeLabels(svg,p,modern,{k,print:true});frame(svg,p,modern);
}
window.inkMap={initialize,draw,writeLabels,printMap,pt,site,defs:()=>defs};
})();
