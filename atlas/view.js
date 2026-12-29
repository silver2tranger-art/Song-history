window.attachAtlas=function({$,current,switchTrack,pause,modal,jump}){
 const {plates,uses,labels,changes}=window.periodMaps;
 const {initialize,draw,writeLabels}=window.inkMap;
 const svg=$('world'),holder=$('geo');
 initialize(svg,true);
 const smaller={
  bo:'从契丹往东看，渤海曾控制东北大片地区。926 年契丹灭渤海。再翻到 938 年，就能看出契丹向东和向南扩展了多远。',
  jiny:'李克用以河东为根基，儿子李存勖接过晋王的位子，后来建立后唐、灭掉后梁。这里的晋与后来石敬瑭建立的后晋相隔一个后唐。',
  qi:'李茂贞以凤翔为中心，守在关中通向蜀地的路上。他保留岐王的称号，与周围的梁、蜀周旋。',
  laterJ:'石敬瑭向契丹求援，借兵建立后晋。代价之一是交出燕云十六州。沿着后晋的北边看，幽州从此在界线的另一侧，成为契丹的南京。',
  liang:'朱温在 907 年取代唐，建立后梁。开封是它经营中原的重心，北面的劲敌晋后来建立后唐，结束了后梁的统治。',
  shu0:'成都的王建建立前蜀。巧的是，朝鲜半岛上高丽的建立者也叫王建。两人相隔数千里，918 年一人去世，另一人刚刚称王。',
  shu:'前蜀灭亡后，孟知祥又在成都称帝，史称后蜀。换到北宋初年的图，仍能看到它守在四川盆地。965 年宋军进入成都。',
  wu:'杨行密家族控制长江下游，以扬州为中心。后来权力转到徐氏手中，吴的地盘大多被南唐继承。',
  tang:'从吴到南唐，江南换了统治者。南唐把都城设在金陵，后来还向福建、湖南扩张。留意它和吴越之间那条很长的边界。',
  tang2:'南唐曾经跨过长江。北宋建立前，后周已夺取它的江北土地。975 年宋军攻入金陵，后主李煜被带到开封。',
  wy:'吴越钱氏以杭州为中心，经营水利和海上贸易。北宋逐一攻下周边诸国后，钱俶于 978 年将所辖州县交给宋廷。',
  han:'917 年，刘氏在广州称帝，史称南汉。南汉控制了岭南大片地区。把目光从海岸移向北边的山岭，就能看出它与楚、南唐之间的地理阻隔。',
  min:'王氏在福建经营的闽，西北是山，东面临海。闽政权瓦解后，泉州一带仍有地方势力，在 961 年的图上可以找到清源。',
  chu:'马氏以长沙为中心经营湖南，史称楚。楚地北接荆南，南通岭南，茶叶可以顺着水路运往外地。',
  jing:'荆南的地盘很小，中心在江陵。沿长江往西能入蜀，往南通湖南。963 年宋军以借道南下为由进入江陵，荆南归宋。',
  qing:'清源指清源军，是以泉州为中心的地方势力。闽亡之后，当地将领一面向周边王朝称臣，一面继续掌管自己的州县。',
  nh:'北汉以太原为都城，倚靠北面的辽，与中原王朝对峙。直到 979 年，宋军才攻下太原。',
  silla:'新罗曾经统治半岛大部，到王建建立高丽时已退守东南。935 年，新罗最后一位国王向高丽归降。',
  baek:'甄萱在半岛西南建立后百济，与新罗、高丽争夺半岛。内乱中，他转而投向曾经的对手王建。936 年，后百济被高丽击败。'
 };
 const shifts={
  907:'高丽、南汉尚未建立',916:'高丽、南汉尚未建立',937:'次年燕云交接后',960:'北宋建立之初',
  1019:'辽与高丽交界一带',1038:'西夏建国后的格局',1096:'大理段氏复位',1115:'金初起，疆界未绘',
  1124:'辽廷尚在，底色取辽亡后',1127:'开封陷落前的疆域',1141:'和议落实后的格局',
  1170:'金都已迁往中都',1189:'金都已迁往中都',1214:'金南迁，底色取战前',1218:'西辽覆亡前的疆域',
  1232:'金的防区已缩小',1234:'金亡后的格局',1253:'蒙古进入大理前的疆域',1271:'元定国号，南宋仍在'
 };
 const framing={
  'abaoji-khan':[590,98,1402,725],'liao-emperor':[640,97,1430,676],
  'goryeo-found':[940,182,1435,545],'dali-found':[372,423,1125,960],'yan-yun':[499,133,1380,733],
  'chanyuan':[505,122,1340,735],'gwiju':[706,135,1412,665],
  'xia-found':[349,94,1251,782],'dali-restored':[366,456,1200,980],
  'jin-found':[560,18,1450,693],'xia-jin-submission':[382,40,1364,682],'dashi-leaves':[382,40,1364,682],
  'jingkang':[622,313,1290,708],'qatwan':[-428,-39,524,416],'shaoxing':[383,136,1370,865],
  'goryeo-military':[736,147,1444,690],'jin-zhangzong':[478,133,1388,786],
  'mongol-found':[254,-20,1363,782],'xia-anquan':[309,24,1273,702],'kaixi':[398,38,1396,862],
  'jin-moves':[550,123,1366,795],'xiliao-end':[-396,-39,957,473],
  'xia-end':[374,100,1203,718],'sanfengshan':[611,343,1262,740],
  'goryeo-island':[1153,322,1389,493],'jin-end':[566,181,1312,778],
  'dali-conquest':[320,503,1080,1000],'kublai':[349,11,1403,872],
  'yuan-name':[421,83,1412,887],'yamen':[458,136,1401,1009]
 };
 const phoneBounds={
  'goryeo-found':[958,198,1438,538],'chanyuan':[680,155,1286,666],'jingkang':[664,328,1215,695],'jin-end':[597,154,1279,770],
  'qingli':[401,154,1237,698],'liao-xia-war':[401,154,1237,698],
  'dali-conquest':[318,562,954,948],'qatwan':[-428,-17,384,423],'xiliao-end':[-147,-36,858,480],
  'jin-found':[642,14,1438,689],'jin-moves':[661,207,1260,721],'sanfengshan':[743,424,1162,682],
  'xia-found':[341,122,1049,667],'xia-end':[366,130,1035,634],
  'yamen':[705,354,1390,952],'goryeo-island':[1194,353,1340,452],'gwiju':[841,176,1421,565]
 };
 const modern=true;
 let whole=false,last=null,camera=null;
 function aim(story,p,phone){
  if(whole)return p.year===1142||p.year===1206?[-452,-84,1575,1035]:[0,15,1570,1053];
  return (phone&&phoneBounds[story.id])||framing[story.id]||[363,119,1415,900];
 }
 function position(){
  const outer=holder.getBoundingClientRect(),b=$('mapWindow').getBoundingClientRect();
  const dx=b.x-outer.x,dy=b.y-outer.y;
  const phone=b.width<600||b.height<355;
  return {phone,dx,dy,x:dx+b.width/2,y:dy+b.height/2,w:b.width,h:b.height,W:outer.width,H:outer.height};
 }
 const clamp=(a,x,b)=>Math.min(b,Math.max(a,x));
 function paintCamera(letters=true){
  if(!camera)return;
  const {w,h,W,H,x,y,phone}=camera;
  const {k,p,s}=camera;
  const western=p.year===1142||p.year===1206;
  camera.cx=clamp(western?-325:248,camera.cx,1450);
  camera.cy=clamp(54,camera.cy,1012);
  const left=camera.cx-x/k,top=camera.cy-y/k;
  svg.setAttribute('viewBox',[left,top,W/k,H/k].join(' '));
  if(!letters)return;
  const range=[camera.cx-w/(2*k),camera.cy-h/(2*k),camera.cx+w/(2*k),camera.cy+h/(2*k)];
  const saved=svg.contains(document.activeElement)&&document.activeElement.dataset.region;
  // Keep labels clear of the map controls, including after rotation or pinch zoom.
  const bounds=holder.getBoundingClientRect();
  const blocked=['tools','mapline','zoom','card','rail'].map(id=>{
   const r=$(id).getBoundingClientRect();
   return [left+(r.left+r.width/2-bounds.left)/k,top+(r.top+r.height/2-bounds.top)/k,(r.width+6)/k,(r.height+6)/k];
  });
  writeLabels(svg,p,modern,{story:s,k,phone,range,blocked});
  if(saved)svg.querySelector(`[data-region="${saved}"][tabindex]`)?.focus({preventScroll:true});
  $('plateFrame').innerHTML=phone?'':`<g opacity=".84" transform="translate(${left+(camera.dx+w+14)/k} ${top+(camera.dy+45)/k}) scale(${.65/k})">${window.inkAtlas.compass}</g>`;
  $('plus').disabled=k>=camera.max;
  $('minus').disabled=k<=camera.min;
 }
 function render(){
  if(holder.hidden||!holder.clientWidth)return;
  const s=current(),p=plates[uses[s.year][0]],b=position();
  if(b.w<=0||b.h<=0)return;
  if(s!==last){last=s;camera=null;whole=false}
  if(!camera||b.w!==camera.w||b.h!==camera.h||b.W!==camera.W||b.H!==camera.H||b.dx!==camera.dx||b.dy!==camera.dy){
   const [l,t,r,u]=aim(s,p,b.phone);
   const k=Math.min(b.w/(r-l),b.h/(u-t),b.phone?2.8:3.7);
   camera={...b,s,p,k,cx:(l+r)/2,cy:(t+u)/2,min:Math.min(k,Math.min(b.w/(p.ids.includes('wk')||p.ids.includes('wk2')?2027:1570),b.h/1038)),max:b.phone?4:5};
  }
  draw(svg,p,modern);
  svg.setAttribute('aria-label',`${s.year} 年故事 · ${p.year} 年形势参考 · ${p.title}`);
  $('key').textContent=`${p.year} 年图 ▾`;
  $('key').setAttribute('aria-label',`${p.year} 年图 · ${p.title}，切换分期与查看说明`);
  $('fit').setAttribute('aria-pressed',whole);
  $('fit').textContent=whole?'聚焦':'全图';
  $('fit').title=whole?'回到故事所在地区':'查看各方位置';
  const note=`${s.year} 年故事 · ${p.year} 年图 · ${shifts[s.year]||p.title}`;
  const legend=s.year===p.year?(b.phone?'虚线为今省界 · 放大看省名':'虚线为今省界　蓝灰小字为今地名'):
   (b.phone?`${p.year} 年图 · ${shifts[s.year]} · 虚线为今省界`:`${note}　|　虚线为今省界 · 蓝灰字为今名`);
  $('mapline').textContent=legend;
  $('mapline').title=uses[s.year][1]||p.read;
  paintCamera();
 }
 function reset(all=false){pause();whole=all;camera=null;render()}
 $('fit').onclick=()=>reset(!whole);
 $('home').onclick=()=>reset();
 $('key').onclick=()=>{
  const {s,p}=camera;
  const note=uses[s.year][1];
  const options=Object.values(plates).map(q=>`<button data-period="${q.year}" aria-pressed="${p===q}"><b>${q.year}</b>${q.title}</button>`).join('');
  modal(`<div class="mapRead">${s.year} 年故事 · ${p.year} 年形势参考</div><h2 id="dialogTitle">${p.title}</h2>`+
    (note?`<div class="book">${note}</div>`:'')+`<p>${changes[p.year]}</p><p>${p.read}</p><h3>跟着版图看变化</h3><div class="periodIndex">${options}</div>`+
    '<p class="mapNote">选择分期会跳到对应故事，展开全图。年份指底图参考年，城址随故事标注。实线概括势力范围，不表示精确疆界。未设色处也有其他政权与部落。虚线为部分今省界，蓝灰字标今名，放大可看更多。山川与海岸主要参考现代地形。</p>',
    '回到当前故事',()=>{});
  for(const btn of $('details').querySelectorAll('[data-period]'))btn.onclick=()=>{
   const year=+btn.dataset.period;
   const eventYear=uses[year]?.[0]===year?year:Number(Object.keys(uses).find(y=>uses[y][0]===year));
   $('modal').close();jump(eventYear);reset(true);
  };
 };
 function select(el){
  if(el.dataset.track){switchTrack(el.dataset.track);return}
  const id=el.dataset.extra, {p}=camera;
  const name=id==='han'&&camera.s.year<917?'岭南刘氏 · 后来的南汉':(p.custom[id]||labels[id])[0];
  const text=name==='武平'?'马氏楚国结束后，湖南各地经历了多次争夺。武平军控制湖南大部。963 年，宋军经过荆南攻入湖南。':smaller[id];
  modal(`<div class="mapRead">${p.year} 年 · 图中邻国</div><h2 id="dialogTitle">${name}</h2><p>${text}</p>`,'回到地图',()=>{});
 }
 const locate=e=>e.target.closest('[data-track],[data-extra]');
 svg.addEventListener('click',e=>{const el=locate(e);if(el&&!moved)select(el)});
 svg.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){const el=locate(e);if(el){e.preventDefault();select(el)}}
 });
 function zoomTo(k,cx=camera.x,cy=camera.y){
  const c=camera;
  const next=clamp(c.min,k,c.max);
  c.cx+=(cx-c.x)*(1/c.k-1/next);c.cy+=(cy-c.y)*(1/c.k-1/next);c.k=next;
 }
 function zoom(f){pause();zoomTo(camera.k*f);paintCamera()}
 $('plus').onclick=()=>zoom(1.4);
 $('minus').onclick=()=>zoom(1/1.4);
 const touches=new Map();
 let moved=false,anchor=null;
 function point(){
  const [a,b]=touches.values();
  if(!a)return null;
  return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}:{...a,d:0};
 }
 svg.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  pause();
  if(!touches.size)moved=false;
  touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
  anchor=point();
  if(touches.size>1)moved=true;
  e.target.setPointerCapture(e.pointerId);
 });
 svg.addEventListener('pointermove',e=>{
  if(!touches.has(e.pointerId))return;
  touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const p=point(),dx=p.x-anchor.x,dy=p.y-anchor.y;
  if(!moved&&Math.hypot(dx,dy)<4)return;
  moved=true;
  camera.cx-=dx/camera.k;camera.cy-=dy/camera.k;
  if(p.d&&anchor.d){const b=svg.getBoundingClientRect();zoomTo(camera.k*p.d/anchor.d,p.x-b.x,p.y-b.y)}
  anchor=p;paintCamera(false);
 });
 function end(e){
  if(!touches.delete(e.pointerId))return;
  anchor=point();if(!anchor&&moved)paintCamera();
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(event,end);
 return render;
};
