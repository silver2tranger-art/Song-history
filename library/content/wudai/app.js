const $=id=>document.getElementById(id)
const icons={
map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
chart:'M3 3v18h18M7 6h8v3H7zM11 12h9v3h-9z',
list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
plus:'M5 12h14M12 5v14',minus:'M5 12h14',home:'M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
prev:'M6 5v14M19 5L9 12l10 7z',next:'M18 5v14M5 5l10 7L5 19z',play:'M7 4l13 8-13 8z',pause:'M6 5h4v14H6zM14 5h4v14h-4z',x:'M6 6l12 12M6 18L18 6'}
function icon(n){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="'+(['play','prev','next','pause'].includes(n)?'currentColor':'none')+'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const extra={
 ding:['定难军','#94865b','#d4c59c','以夏州为中心的党项拓跋氏势力，后来以李为姓。中原王朝屡次更替，定难军仍由当地家族掌握，名义上的归属与实际控制并不总是一致。',923],
 gan:['虔州','#8a8770','#d4cbaa','虔州在今江西赣州。唐末卢光稠据有此地，后来谭全播主政，直到 918 年才被吴军攻克。',918],
 lang:['朗州','#a98746','#dbbd7c','今湖南常德。南唐攻克长沙时，刘言等人仍据朗州。次年，王逵、周行逢等率军进入长沙，南唐势力退出。',952],
 taiyuan:['晋','#b07d33','#ebcb84','李克用父子以太原为根据地，沿用唐朝年号，与后梁争夺北方。923 年晋王李存勖称帝，建立后唐。这个晋和石敬瑭后来建立的后晋相隔一代。',923],
 qi:['岐','#a17e98','#d4b9cc','李茂贞占据凤翔，自唐末起便是西北的重要势力。唐亡后，他仍沿用唐朝年号。后唐灭梁后，他向新朝称臣。岐没有列入传统的十国。',924],
 you:['幽州','#717c72','#c3ceba','刘氏父子据有幽州。刘守光后来称帝，建立短暂的燕政权。913 年，晋军攻下幽州。',917],
 hebei:['河北诸镇','#a18f6c','#d9cbaa','镇州的王镕、定州的王处直原先依附后梁，后来与晋结盟，但仍各自掌兵。917 年图中的“镇定”指这一带，周边则有大片地方已经落入晋军手中。',917],
 ling:['岭南','#ac6d4e','#e8b696','刘隐及弟弟刘岩先后在广州掌权。917 年刘岩称帝，这才有了后来所说的南汉。',917],
 jing:['荆南','#a86773','#e2b2b7','高季兴受后梁任命，镇守江陵。924 年受封南平王后，这个长江中游的小政权通常称为南平，也叫荆南。',924],
 fujian:['福建王氏','#946687','#ceb1ce','闽王王审知受封之前，王氏兄弟已经控制了福建。地图在 909 年以前使用地方势力的称呼。',909],
 hunan:['湖南','#a88a4d','#dbc99f','楚亡后，南唐一度进入长沙，很快被当地将领逐出。刘言、王逵、周行逢等先后掌权，直到 963 年宋军进入湖南。',963],
 fuzhou:['福州','#8a7763','#d7c79e','闽亡后，福州由李仁达等人控制。吴越派兵增援福州，击败南唐军，取得这片沿海地区。',947],
 quanzhou:['泉漳','#b28d4f','#e8ca95','闽亡后，泉州、漳州一带由当地军人掌握，先后依附南唐和宋。978 年，陈洪进将所辖州县交给宋朝。',978],
 liao:['辽','#8b896a','#d0cfaf','契丹扶持石敬瑭建立后晋，取得燕云十六州。959 年后周夺回瀛、莫二州等地，但直到 979 年，幽州和云州仍由辽掌握。',936]
}
let index=0,playing=null,view='map',zoom=1,tx=0,ty=0,scale=1,cx,cy,ratio=1
const country=k=>states[k]||extra[k],color=(k,i)=>states[k]?states[k][i+4]:extra[k][i]
$('seamask').setAttribute('d',sea)
$('back').innerHTML='<path d="'+sea+'" fill="url(#seaColor)" fill-rule="evenodd"/><path d="'+sea+'" fill="url(#wave)" fill-rule="evenodd"/>'+[24,16,9,3].map(w=>'<path fill="none" stroke="#738d81" stroke-width="'+w+'" opacity=".15" d="'+sea+'"/>').join('')+'<path fill="none" stroke="#6a8076" stroke-width="1.6" d="'+sea+'"/><g fill="#d9d7bd" stroke="#818569"><path d="M772 436l9 -6 6 4 -9 5zM770 446l4 -3 3 4 -6 2zM736 636l4 2 -3 6 -2 -2zM762 466l5 2 -5 5zM471 717l4 -3 5 4 -8 3zM838 334l14 -5 15 2 1 5 -25 5z" /></g>'
const blue='#6096a0'
function riverSVG(points,w){return '<polyline points="'+points+'" stroke-linejoin="round" fill="none" stroke="'+blue+'" stroke-width="'+w+'"/>'}
$('water').innerHTML='<g class="rivers" opacity=".88">'+rivers.map(([r,w])=>riverSVG(parse(r).join(' '),w)).join('')+riverSVG(raw.river.join(' '),3.6)+'<path fill="'+blue+'" d="M424 467l18 -5 11 6 9 -6 -5 16 -13 2 -3 11 -11 -10 -12 -6zM575 457l10 12 -5 18 -4 -7 -12 3 4 -15 7 3zM676 416l6 -9 13 3 4 10 -15 6 -5 -7zM610 367l10 -5 7 5 -6 9 -8 -1z"/></g><g opacity=".77"><use href="#boat" transform="translate(909,565) scale(.95)"/><use href="#boat" transform="translate(992,511) scale(.48)"/></g>'
// 常驻现代参照图层。边界投影与历史治所使用同一坐标；只遮罩旧地图中的海域。
// 保持历史文字、城址和交互优先；根据当前视野隐藏拥挤的现代文字。
$('modernBoundaries').innerHTML='<path d="'+modernGrid+'" fill="none" stroke="#fff7dd" stroke-width="1.8" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" stroke-linecap="round" opacity=".68"/><path d="'+modernGrid+'" fill="none" stroke="#355c6a" stroke-width=".95" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" stroke-linecap="round" opacity=".75"/>'
let modernFrame=0
const modernNameOrder=['河南','河北','山东','山西','陕西','湖北','湖南','四川','江苏','安徽','浙江','江西','福建','广东','广西','贵州','云南','宁夏','内蒙古','甘肃','重庆','辽宁','海南','台湾','青海','吉林','黑龙江','西藏','新疆']
const modernCandidates=modernProvinces.slice().sort((a,b)=>modernNameOrder.indexOf(a[0])-modernNameOrder.indexOf(b[0]))
function scheduleModernNames(){
 if(!modernFrame)modernFrame=requestAnimationFrame(()=>{modernFrame=0;drawModernNames()})
}
function drawModernNames(){
 if(view!=='map'||!scale||!Number.isFinite(cx))return
 const layer=$('modernNames'),rect=$('atlas').getBoundingClientRect(),k=scale*zoom,kx=k*ratio
 if(!rect.width||!rect.height||!kx)return
 const phone=innerWidth<=760,px=phone?11:12
 const font=Math.max(11,Math.min(39,px/k))
 const worldPoint=(x,y)=>[rect.left+cx+tx+(x-448)*kx,rect.top+cy+ty+(y-430)*k]
 const valid=r=>r.width>0&&r.height>0
 const occupied=[...$('labels').querySelectorAll('text, circle'),...['story','timeline','tools','compass','legend'].map($)].map(n=>n.getBoundingClientRect()).filter(valid)
 const clash=(a,b,gap=3)=>a.left<b.right+gap&&a.right>b.left-gap&&a.top<b.bottom+gap&&a.bottom>b.top-gap
 const fits=b=>b.left>=rect.left+3&&b.right<=rect.right-3&&b.top>=rect.top+3&&b.bottom<=rect.bottom-3&&!occupied.some(a=>clash(a,b))
 const limit=phone?(zoom<1.3?12:20):36
 let shown=0,out=''
 function add(n,x,y,city=false){
  const [sx,sy]=worldPoint(x,y)
  const h=font*k,w=(n.length+.55)*font*kx
  // 城名锚定于城址，省名仅在其附近小幅避让，不移动历史内容。
  const shifts=city?[[0,-15],[14,0],[-14,0],[0,15]]:[[0,0],[-12,0],[12,0],[0,-12],[0,12],[-17,9],[17,-9]]
  for(const [dx,dy] of shifts){
   const a=sx+dx,b=sy+dy,box={left:a-w/2,right:a+w/2,top:b-h/2,bottom:b+h/2}
   if(!fits(box))continue
   occupied.push(box);shown++
   if(city)out+='<circle class="modern-point" cx="'+x+'" cy="'+y+'" r="'+Math.max(1.7,2.3/k)+'"/>'
   out+='<text class="modern-name'+(city?' modern-city':'')+'" x="'+(x+dx/kx)+'" y="'+(y+dy/k)+'" font-size="'+font+'" dominant-baseline="central">'+n+'</text>'
   return
  }
 }
 // 北京、南京和荆州等熟悉的现代城市帮助辨认古地名；缩放后增加其他城市。
 for(const [n,x,y] of modernCities){if(shown>=limit)break;if(zoom>=1.3||['北京','南京','荆州'].includes(n))add(n,x,y,true)}
 for(const [n,x,y] of modernCandidates){if(shown>=limit)break;add(n,x,y)}
 layer.innerHTML=out
}
function renderMap(y){
 let shapes=layout(y),links={},regions={}
 for(let [k,p] of shapes){
  regions[k]=(regions[k]||'')+path(p)
  for(let l of p.split(' '))(links[l.replace('-','')]??=[]).push(k)
 }
 $('territories').innerHTML=Object.keys(regions).map(k=>'<path data-country="'+k+'" fill-rule="evenodd" fill="'+color(k,2)+'" stroke="'+color(k,2)+'" stroke-width="1.3" d="'+regions[k]+'"/>').join('')
 let edges=''
 for(let [key,neighbors] of Object.entries(links)){
 if(neighbors.length>1&&neighbors[0]==neighbors[1])continue
 const edge='M'+raw[key].join(' ')
 edges+='<path d="'+edge+'" stroke="#fff6dc" stroke-width="3.8"/><path d="'+edge+'" stroke="'+(neighbors.length==1?color(neighbors[0],1):'#6f573d')+'" stroke-width="1.45"/>'
 }
 $('borders').innerHTML='<g stroke-linejoin="round" stroke-linecap="round" fill="none">'+edges+'</g>'
 drawNames()
}
function drawNames(){
 const compact=scale<.68;const y=events[index][0],c=layout(y)[0][0], early=y<923,late=y>=960;
 let out=''
 const size=(n)=>Math.max(n,Math.min(n*1.55,n*.89/scale/Math.min(1,Math.sqrt(zoom))))
 function label(k,x,y,n=32,name){
 out+='<text data-country="'+k+'" tabindex="0" role="button" aria-label="了解'+country(k)[0]+'" class="state" x="'+x+'" y="'+y+'" font-size="'+size(n)+'">'+(name||country(k)[0])+'</text>'}
 function city(n,left=false,dy=0,former=false){
 const [x,y]=projectCity(n);let r=size(5.9)
 out+='<g class="cap" pointer-events="none"><circle cx="'+x+'" cy="'+y+'" r="'+(former?r*.72:r)+'" fill="#fff8de" stroke="#453726" stroke-width="1.8"/><circle cx="'+x+'" cy="'+y+'" r="'+(former?0:r*.53)+'" fill="#423323"/><text class="city" style="text-anchor:'+(left?'end':'start')+'" x="'+(x+(left?-1:1)*(r+5))+'" y="'+(y+dy+size(6.5))+'" font-size="'+size(18)+'">'+n+'</text></g>'}
 function place(n,x,y,f=24,cl='around place',a=0){out+='<text class="'+cl+'" transform="translate('+x+','+y+') rotate('+a+')" font-size="'+size(f)+'">'+n+'</text>'}
 place(y<947?'契丹':'辽',564,60,33)
 if(scale*ratio*545<cx-$('story').getBoundingClientRect().right-10)place('吐蕃诸部',-23,320,27);if(cx-scale*ratio*441>Math.max(0,$('story').getBoundingClientRect().right*(innerWidth>760&&innerWidth>innerHeight*.84?1:0)))place(y<928?'大长和':y<937?'大义宁':'大理',79,609,27)
 label('ding',319,213,compact?14:16);place('党项诸部',compact?165:148,118,compact?19:21);if(cx+scale*ratio*468<innerWidth)place('东海',858,444,24,'blue',-12);place('南海',610,789,23,'blue')
 place('黄河',305,85,17,'blue rivers',3);place('长江',compact?302:305,compact?460:421,16,'blue rivers',-12)
 if(early){
 label('taiyuan',439,184,30);city('太原',true,17)
 if(y<917){label('you',576,136,20);label('hebei',538,219,16,'河北诸镇')}else label('hebei',519,198,compact?14:16,'镇定')
 }else if(y>=951&&y<979){label('beihan',440,181,24);city('太原',true,17)}
 if(y<924)label('qi',y<917?212:262,y<917?291:286,y<917?30:20)
 if(y>=938)place('燕云',545,137,17)
 label(c,compact?595:589,304,compact?33:early?40:42);if(c==='tang'||y===909||y===936)city('洛阳',true,6);else city('开封',true,8)
 if(y<925||(y>=934&&y<965)){label(y<925?'qianshu':'houshu',compact?208:220,412,compact?30:36);city('成都',false,9)}
 if(y<963){

 label(y<924?'jing':'nanping',compact?395:399,441,compact?16:19);
 if(y===951)label('lang',380,495,18)
 else label(y<951?'chu':'hunan',compact?383:398,compact?548:537,compact?24:30)
 if(y<918)label('gan',545,589,17)
 if(y<951)city('长沙',true,-2)
 }
 if(y<971){label(y<917?'ling':'nanhan',y<951?423:400,y<951?675:660,compact?28:31);city('广州',false,-9)}
 if(y<975){label(y<937?'wu':'nantang',y===951?496:556,y===951?550:512,compact?28:33);if(y<937)city('扬州',true,-14);else city('金陵',true,14)}
 if(y<978){label('wuyue',691,compact?492:485,compact?23:26);city('杭州',true,5)}
 if(y<945){label(y<909?'fujian':'min',635,562,y<909?18:30);city('福州',true,13)}
 else if(y<978){label('quanzhou',615,631,17);if(y<947)label('fuzhou',677,559,17)}
 if(y<963)city('江陵',false,0)
 if(y>=923&&(y<951||y===979))city('太原',true,10,true)
 if((y>=925&&y<934)||y>=965)city('成都',false,9,true)
 if(y>=951)city('长沙',true,-2,true)
 if(y>=963)city('江陵',false,0,true)
 if(y>=971)city('广州',false,-9,true)
 if(y>=975)city('金陵',true,14,true)
 if(y>=978)city('杭州',true,5,true)
 if(y>=937)city('扬州',true,-16,true)
 if(y>=978)city('福州',true,13,true)
 $('labels').innerHTML=out
}
function transform(){
 const w=$('map').clientWidth,h=$('map').clientHeight
 tx=Math.max(-w*.42*zoom,Math.min(w*.42*zoom,tx));ty=Math.max(-h*.38*zoom,Math.min(h*.38*zoom,ty))
 $('world').setAttribute('transform','translate('+(cx+tx)+' '+(cy+ty)+') scale('+(scale*zoom*ratio)+' '+(scale*zoom)+') translate(-448 -430)')
 $('minus').disabled=zoom<=.8;$('plus').disabled=zoom>=3.99;scheduleModernNames()
}
function resize(){
 if(view!=='map')return
 const w=$('map').clientWidth, story=$('story').getBoundingClientRect(),top=$('map').getBoundingClientRect().top,small=innerWidth<=760||innerWidth<=1199&&innerWidth<=innerHeight*.84
 let bottom=(small?story.top:$('timeline').getBoundingClientRect().top)-top
 let space=w-(small?0:story.right),left=w-space
 scale=Math.min(bottom/876,space/(small?800:890))
 ratio=Math.min(small?.98:1.02,space/((small?790:890)*scale))
 cx=left+space*(small?.5:.452);cy=bottom*.506
 transform();drawNames()
}
function zoomAt(n,x=cx,y=cy){
 let to=Math.max(.8,Math.min(4,n))
 tx=(x-cx)-(x-cx-tx)*to/zoom;ty=(y-cy)-(y-cy-ty)*to/zoom;zoom=to;transform()
}
$('plus').onclick=()=>zoomAt(zoom*1.3);$('minus').onclick=()=>zoomAt(zoom/1.3)
$('home').onclick=()=>{zoom=1;tx=ty=0;transform()}
const pointers=new Map();let moved=false,origin,dist=()=>Math.hypot(...['clientX','clientY'].map(a=>{let [l,r]=pointers.values();return l[a]-r[a]}))
const stage=$('stage')
stage.onpointerdown=e=>{if(e.button!==0)return;pointers.set(e.pointerId,e);stage.setPointerCapture(e.pointerId);origin=e;moved=pointers.size>1;stage.classList.add('drag')}
stage.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return
 let old=pointers.get(e.pointerId),d=pointers.size===2?dist():0;pointers.set(e.pointerId,e)
 if(d){let [a,b]=pointers.values();zoomAt(zoom*dist()/d,(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2-stage.getBoundingClientRect().top);return}
 if(Math.hypot(e.clientX-origin.clientX,e.clientY-origin.clientY)>4)moved=true
 if(moved){tx+=e.clientX-old.clientX;ty+=e.clientY-old.clientY;transform()}
}
stage.onpointerup=stage.onpointercancel=e=>{
 pointers.delete(e.pointerId);if(!pointers.size)stage.classList.remove('drag')
 if(!moved&&e.type==='pointerup'&&origin.target.dataset.country)stateInfo(origin.target.dataset.country)
}
stage.onwheel=e=>{e.preventDefault();zoomAt(zoom*Math.exp(-e.deltaY*.0014),e.clientX,e.clientY-stage.getBoundingClientRect().top)}
function highlight(k){document.querySelectorAll('#world [data-country]').forEach(el=>el.classList.toggle('lit',el.dataset.country===k))}
stage.onpointerover=e=>{if(e.pointerType==='mouse')highlight(e.target.dataset.country)}
stage.onpointerleave=()=>highlight('')
stage.onkeydown=e=>{if(['Enter',' '].includes(e.key)&&e.target.dataset.country){e.preventDefault();stateInfo(e.target.dataset.country)}}
$('layers').onclick=()=>{$('options').hidden=!$('options').hidden;$('layers').classList.toggle('on',!$('options').hidden);$('layers').setAttribute('aria-expanded',!$('options').hidden)}
document.addEventListener('pointerdown',e=>{if(!$('options').hidden&&!e.target.closest('#options,#layers'))$('layers').click()})
for(let k of ['City','River','Around'])$('show'+k).onchange=e=>{$('atlas').classList.toggle('no-'+k.toLowerCase(),!e.target.checked);if(k==='City')$('legend').querySelector('.legend-historical').hidden=!e.target.checked;scheduleModernNames()}
const major={907:'唐朝灭亡',917:'南汉建立',923:'后唐灭梁',934:'后蜀建立',936:'后晋建立',947:'后汉建立',951:'后周建立',958:'江北易主',960:'北宋建立',965:'后蜀灭亡',975:'南唐灭亡',979:'北汉灭亡'}
let pos=0
const positions=events.map(([y],i)=>{if(major[y])return pos++
 let next=events.findIndex(([v],j)=>j>i&&major[v]),prev=i-1;while(!major[events[prev][0]])prev--
 return pos-1+(i-prev)/(next-prev)
}).map(v=>v*100/(Object.keys(major).length-1))
events.forEach(([y,title],i)=>{
 const node=document.createElement('button')
 node.className='stop'+(major[y]?'':' minor')
 node.style.left=positions[i]+'%';node.dataset.year=y;node.title=y+' 年 · '+title;node.setAttribute('aria-label',node.title)
 node.innerHTML=major[y]?'<em>'+y+'</em><span></span><small>'+major[y]+'</small>':'<span></span>'
 node.onclick=()=>go(i);$('rail').append(node)
})
const stops=[...document.querySelectorAll('.stop')]
function spaceTicks(i){
 const rail=$('rail').clientWidth;stops.forEach((el,n)=>el.classList.toggle('dimYear',i!==null&&i!==n&&stops[i].classList.contains('minor')&&Math.abs(positions[n]-positions[i])*rail/100<41))
}
stops.forEach((b,i)=>{if(b.classList.contains('minor')){b.onmouseenter=()=>spaceTicks(i);b.onmouseleave=()=>spaceTicks(index)}})
function playIcon(){
 $('play').innerHTML=icon(playing?'pause':'play')
 $('play').title=playing?'暂停':'自动播放';$('play').setAttribute('aria-label',$('play').title)
}
function pause(){clearInterval(playing);playing=null;playIcon()}
function go(i,auto=false){
 if(!auto)pause()
 index=Math.max(0,Math.min(events.length-1,i))
 const [y,title,summary]=events[index]
 $('content').innerHTML='<div class="year">公元 <b>'+y+'</b> 年</div><h1>'+title+'</h1><p>'+summary+'</p><div class="art" aria-hidden="true"></div><button class="read" id="read">'+icon('book')+' 事件解读</button>'
 $('read').onclick=()=>story()
 $('prev').disabled=index===0;$('next').disabled=index===events.length-1
 $('legend').querySelector('.legend-historical').innerHTML='<span class="capital"></span>都城与治所'+(y>=923?'<span class="capital old"></span>旧都与旧治所':'')+'<span class="rule"></span>疆域示意';
 $('progress').style.width=positions[index]+'%';spaceTicks(index)
 stops.forEach((el,n)=>{el.classList.toggle('chosen',index===n);el.classList.toggle('past',n<index);el.setAttribute('aria-current',index===n?'step':'false')})
 const box=$('scroll');box.scrollTo({left:$('rail').offsetLeft-box.offsetLeft+stops[index].offsetLeft-box.clientWidth/2,behavior:auto?'smooth':'instant'})
 renderMap(y);resize();updateLocation()
 if(index===events.length-1)pause()
}
function openYear(y){
 if($('modal').open)$('modal').close()
 switchTo('map');$('home').click();go(events.findIndex(e=>e[0]===y))
}
$('play').onclick=()=>{
 if(playing){pause();return}
 if(index===events.length-1)go(0)
 playing=setInterval(()=>go(index+1,true),7300);playIcon()
}
$('next').onclick=()=>go(index+1);$('prev').onclick=()=>go(index-1)
document.addEventListener('keydown',e=>{
 if(view!=='map'||$('modal').open)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1))}
 if(e.key==='Escape'&&!$('options').hidden)$('layers').click()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
function popup(body){
 pause()
 document.querySelector('article').innerHTML=body
 if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0
}
function jump(y){return '<button class="read" data-jump="'+y+'">'+icon('map')+' 查看 '+y+' 年地图</button>'}
function story(at=index){
 let [y,title,desc,question,why,where]=events[at]
 popup('<div class="kicker">公元 '+y+' 年</div><h2>'+title+'</h2><p>'+desc+'</p><h3>'+question+'</h3><p>'+why+'</p><h3>在地图上找一找</h3><p>'+where+'</p>'+jump(y))
}
$('dismiss').onclick=()=>$('modal').close()
$('modal').onclick=e=>{if(e.target===$('modal')){let b=$('modal').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('modal').close()}}
document.addEventListener('click',e=>{let el=e.target.closest('[data-jump],[data-state]');if(!el)return;if(el.dataset.jump)openYear(+el.dataset.jump);else stateInfo(el.dataset.state)})
function stateInfo(k){
 const s=states[k]
 if(!s){
  let [name,,,desc,y]=extra[k]
  if(k==='liao'){name=events[index][0]<947?'契丹':'辽';y=938}
  popup('<div class="kicker">相关势力</div><h2>'+name+'</h2><p>'+desc+'</p>'+jump(y))
  return
 }
 let [name,start,end,cap,,,,desc,y]=s
 const [theme,people,steps]=profiles[k]
 const which=five.includes(k)?'五代 · 第'+'一二三四五'[five.indexOf(k)]+'朝':ten.includes(k)?'十国之一':'宋朝'
 popup(`<div class="kicker">${which}　${start} — ${end} 年</div><h2>${name}</h2>
 <div class="capitalName">主要都城　${cap}</div>
 <h3>${theme}</h3><p>${desc}</p>
 <h3>代表人物</h3><div class="portraits">${people.map(([n,b])=>'<div><b>'+n+'</b><span>'+b+'</span></div>').join('')}</div>
 <h3>兴亡大事</h3><div class="sequence">${steps.map(([d,b])=>'<div><b>'+d+'</b><p>'+b+'</p></div>').join('')}</div>${jump(y)}`)
}
function primer(){
 popup(`<section class="primer">
 <div class="kicker">新手导读　·　907 — 979 年</div>
 <h2>五代看先后，十国看并存</h2>
 <p>唐朝末年，许多地方将领手里有兵、有钱。朱温夺得皇位后，这些地方仍由各自的将领控制。</p>
 <div class="guideBlock">
 <h3>中原先后换了五个王朝</h3>
 <p>五代的都城主要在开封和洛阳。点下方朝代，看谁取代了谁。</p>
 <div class="succession">${five.map(k=>'<button data-state="'+k+'">'+states[k][0]+'<small>'+states[k][1]+'–'+states[k][2]+'</small></button>').join('')}</div>
 </div>
 <div class="guideBlock">
 <h3>十国从未在同一年全部出现</h3>
 <p>十国是这一时期先后出现的十个主要地方政权，只有北汉在北方。比如同样定都成都，前蜀在 925 年灭亡，后蜀到 934 年才建立。</p>
 </div>
 <h3>记住三个年份</h3>
 <div class="keyYears">
 <button data-jump="907"><b>907</b><span>唐亡，后梁建立</span></button>
 <button data-jump="960"><b>960</b><span>北宋建立，六国仍在</span></button>
 <button data-jump="979"><b>979</b><span>北汉降宋，十国结束</span></button>
 </div>
 <button class="read guideCta" id="readChart">${icon('chart')} 到年表看 960 年还有哪六国</button>
 <details><summary>怎样操作地图和年表？</summary>
 <p><b>地图</b>　点政权看人物和大事，点底部年份或圆点换地图。实心圆代表主要都城或治所，空心圆为部分旧都与旧治所。虚线和蓝灰字为现代省界及今地名，始终显示；放大可查看更多。</p>
 <p><b>年表</b>　拖动年份查看当时有哪些政权。深色条表示当年仍在的政权。点大事记里的事件，年表会跳到同年。</p></details>
 <details><summary>地图精度、纪年口径与参考资料</summary>
<h3>两种时间尺度</h3><p>地图选取 ${events.length} 个转折点，间距按事件分段，小点也可以点击。年表按年份等比例绘制，点选年份或大事记中的事件即可对照。政权在交接年按变局发生后计入，图条长度按起止年之差绘制。</p>
<h3>哪些位置可以据图比较？</h3><p>都城与治所参照中国历史地理信息系统（CHGIS）地名资料定位，使用统一的经纬度换算。可以比较都城的相对位置、主要势力的消长与江淮等大致分界。</p>
<p>边界按历史地理资料概括绘制，未逐州复原。颜色代表主要控制区，未区分所有臣属、羁縻和短期争夺。地形纹理、海岸、河道及周边势力仅供辨认方位。地图无法用来量算面积或判定具体县城归属。现代省界、省名参照本站辽宋地图使用的 <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener">Natural Earth</a> 数据，转换到本图坐标并适当简化；与示意历史边界、海岸不一定完全吻合。</p>
<h3>为什么有些年表差一年？</h3><p>本页采用常见的王朝起讫年。后唐与后晋以石敬瑭 936 年即位为分界，后唐末帝身亡换算到公历已是 937 年初。后晋、后汉的终年按 947、951 年标注，按旧历末年列出的年表也有 946、950 的记法。</p>
<h3>什么时候算建国？</h3><p>十国统一采用常见史称。吴从杨行密受封吴王的 902 年算起，闽和南平分别从 909、924 年封王起算。前蜀以王建 907 年称帝起算，南汉从 917 年称帝起算，南唐从 937 年代吴起算。割据、受封、称帝、改国号可能发生在不同年份。</p>
<p>燕云以 936 年许地、938 年奉送图籍、959 年后周收复部分地区分段。契丹与辽的称呼按通行的 947 年改号说切换。</p>
<h3>查阅与对照</h3><div class="links">
<a target="_blank" rel="noopener" href="https://courses.edx.org/c4x/PekingX/02132750x/asset/09.pdf#page=2">北京大学课程 · 五代十国全图与年表</a>
<a target="_blank" rel="noopener" href="https://www.dpm.org.cn/Uploads/File/2023/01/16/u63c4ca4da93c1.pdf#page=12">故宫博物院 · 燕云图籍交割</a>
<a target="_blank" rel="noopener" href="https://whly.hebei.gov.cn/c/2023-10-26/574329.html">河北省文旅厅 · 后周取三关</a>
<a target="_blank" rel="noopener" href="https://ygx.sxu.edu.cn/portals/15wdsg">山西大学 · 五代十国纪年</a>
<a target="_blank" rel="noopener" href="https://tgaz.fudan.edu.cn/tgaz/placename/hvd_32305">复旦大学 · 历史地名库江宁府条</a>
<a target="_blank" rel="noopener" href="https://www.dpm.org.cn/Uploads/File/2023/07/19/u64b7500e18409.pdf">故宫博物院院刊 · 燕云十六州</a>
<a target="_blank" rel="noopener" href="https://fz.fjdsfzw.org.cn/wap/2020-11-26/content_98300.html">福州史志 · 闽亡后的福州与泉漳</a>
<a target="_blank" rel="noopener" href="https://www.gsdfszw.org.cn/gsdqzl/gk/202107/P020210701596639384340.pdf#page=88">甘肃地方志 · 秦凤四州</a>
<a target="_blank" rel="noopener" href="https://zh.wikisource.org/zh-hans/宋史/卷002">《宋史》太祖本纪</a>
<a target="_blank" rel="noopener" href="https://zh.wikisource.org/zh-hans/宋史/卷004">《宋史》太宗本纪</a></div></details></section>`)
}
$('guide').onclick=primer
document.addEventListener('click',e=>{
 if(e.target.closest('#readChart')){$('modal').close();switchTo('chart');selectYear(960)}
})
const rulers=[...five,'song'],local=['wu','qianshu','wuyue','chu','min','nanhan','nanping','houshu','nantang','beihan']
const pct=y=>(y-902)/77*100+'%'
let chosen=907
const oneRow=k=>{
 let [name,from,to]=states[k]
 return `<button class="trow" data-state="${k}" aria-label="${name} ${from} 至 ${to} 年"><span class="rname"><b>${name}</b><small>${from}–${to}</small></span><span class="rtrack"><span class="inkbar" style="left:${pct(from)};width:${pct(Math.min(to,979)-from+902)}"></span></span></button>`
}
$('chart').innerHTML=`<div class="inside chron">
<div class="chhead"><div><h1>年表与大事记</h1><p>拖动年份看并存政权，点选大事看格局变迁。</p></div><button class="read" id="returnMap">${icon('map')} 查看地图</button></div>
<div class="books"><section class="gantt paper">
<div class="dial"><div class="stamp"><button id="less" aria-label="前一年">${icon('prev')}</button><b id="now"></b><button id="more" aria-label="后一年">${icon('next')}</button></div><span id="count"></span></div>
<div id="coexist" aria-live="polite"></div><div id="pivot"></div><div class="matrix">
<div class="scales"><span>政权 · 起止年</span><div id="ticks">${[902,910,920,930,940,950,960,970,979].map(y=>'<span style="left:'+pct(y)+'">'+y+'</span>').join('')}</div></div>
<div class="pickline"><label for="range">选择年份</label><div class="slider"><input type="range" id="range" min="902" max="979" value="907" aria-label="选择对照年份"></div></div>
<div class="group">中原<span>五代与北宋</span></div>
<div class="dynasties">${rulers.map(oneRow).join('')}</div>
<div class="group lower">十国<span>九国在南方，北汉在太原</span></div>
<div class="kingdoms">${local.map(oneRow).join('')}</div>
<div class="plumb" id="plumb">${[910,920,930,940,950,960,970].map(y=>'<i style="left:'+pct(y)+'"></i>').join('')}<div id="needle"></div></div>
</div><p class="footnote">吴从 902 年受封算起。北宋延续至 1127 年，图中截到 979 年。</p></section>
<aside class="events paper"><div class="mhead"><h2>大事记</h2><small id="eventStage"></small></div>
<div id="between" hidden></div><div class="eventScroller" id="events">${events.map(([y,t,d])=>`<div class="record" data-when="${y}"><button aria-expanded="false" class="eventPick"><time>${y}</time><b>${t}</b></button><div class="storyline" hidden><p>${d}</p><div><button data-jump="${y}">查看地图</button><button data-interpret="${y}">事件解读</button></div></div></div>`).join('')}</div>
</aside></div></div>`
function selectYear(y,scroll=true){
 chosen=y
 $('now').textContent=y+' 年'
 $('range').value=y
 $('less').disabled=y<=902;$('more').disabled=y>=979
 $('needle').style.left=pct(y)
 const live=k=>states[k][1]<=y&&states[k][2]>y
 const center=rulers.find(live),others=local.filter(live),count=others.length
 $('count').textContent= count?'十国中有 '+count+' 国存续':'十国割据结束'
 $('coexist').innerHTML='<b>'+(center?states[center][0]:'唐朝')+'</b>'+(count?' <span>与</span> '+others.map(k=>states[k][0]).join('、'):' <span>已统一中原和南方主要割据地区</span>')
 $('eventStage').textContent=y<907?'唐末':y<923?'梁晋相争':y<951?'中原易主':y<960?'后周扩张':'北宋统一进程'
 const target=events.findIndex(([t])=>t>=y), exact=events[target][0]===y
 const near=exact?target:Math.max(0,target-1)
 const background=i=>i<0?[902,'杨行密受封吴王']:events[i]
 const point=(i)=>{const [year,title]=background(i);return '<button data-see="'+year+'"><time>'+year+'</time> '+title+'</button>'}
 $('pivot').innerHTML=exact?point(target):point(target-1)+'<span>到</span>'+point(target)
 $('between').hidden=exact
 if(!exact){
  const before=background(target-1)[0],after=background(target)[0]
  $('between').innerHTML='<strong>'+y+' 年</strong><span>'+(y===902?'杨行密受封吴王':'距上一节点 '+(y-before)+' 年')+'　·　距下一节点 '+(after-y)+' 年</span>'
  $('events').insertBefore($('between'),$('events').querySelector('[data-when="'+after+'"]'))
 }

 document.querySelectorAll('.trow').forEach(el=>el.classList.toggle('alive',live(el.dataset.state)))
 document.querySelectorAll('.record').forEach(el=>{
  const active=Number(el.dataset.when)===y
  el.classList.toggle('selected',active)
  el.querySelector('.eventPick').setAttribute('aria-expanded',active)
  el.querySelector('.storyline').hidden=!active
 })
 const box=$('events'), item=!exact?$('between'):box.querySelector('[data-when="'+events[near][0]+'"]')
 if(scroll||item.offsetTop<box.scrollTop||item.offsetTop+item.offsetHeight>box.scrollTop+box.clientHeight)box.scrollTop=item.offsetTop-(exact?10:Math.floor(box.clientHeight*.36))
 const mapYear=events[near][0]
 $('returnMap').innerHTML=icon('map')+(exact?'查看 ':'参考 ')+mapYear+' 年地图'
 $('returnMap').onclick=()=>openYear(mapYear)
 updateLocation()
}
$('chart').addEventListener('click',e=>{
 const t=e.target.closest('[data-see]')
 if(!t)return
 if(+t.dataset.see===902){stateInfo('wu');return}
 if(+t.dataset.see===chosen)story(events.findIndex(it=>it[0]===chosen))
 else selectYear(+t.dataset.see)
})
$('events').onclick=e=>{
 const item=e.target.closest('.eventPick')
 if(item){selectYear(+item.closest('.record').dataset.when,false);return}
 const read=e.target.closest('[data-interpret]')
 if(read)story(events.findIndex(t=>t[0]===+read.dataset.interpret))
}
$('range').oninput=e=>selectYear(+e.target.value)
$('ticks').onclick=e=>{let rect=$('ticks').getBoundingClientRect();selectYear(Math.min(979,Math.max(902,Math.round(902+77*(e.clientX-rect.left)/rect.width))))}
$('less').onclick=()=>selectYear(Math.max(902,chosen-1))
$('more').onclick=()=>selectYear(Math.min(979,chosen+1))
function switchTo(v){
 if(!v||view===v)return
 if(view==='chart'&&v==='map')index=Math.max(0,events.findLastIndex(([y])=>y<=chosen))
 pause();view=v
 document.querySelectorAll('main').forEach(n=>n.hidden=n.id!==v)
 document.querySelectorAll('nav [data-view]').forEach(n=>{n.classList.toggle('active',n.dataset.view===v);n.setAttribute('aria-pressed',n.dataset.view===v)})
 window.scrollTo(0,0)
 if(v==='chart')selectYear(events[index][0])
 if(v==='map'){resize();go(index)}
}
document.querySelectorAll('nav [data-view]').forEach(n=>n.onclick=()=>switchTo(n.dataset.view))
$('logo').onclick=e=>{e.preventDefault();openYear(907)}
window.addEventListener('resize',()=>{resize();spaceTicks(index)})
new ResizeObserver(resize).observe($('story'))
document.fonts?.ready.then(scheduleModernNames)

function updateLocation(){
 if(!started)return
 const url=new URL(location.href)
 url.searchParams.delete('guide');url.searchParams.set('view',view)
 url.searchParams.set('year',view==='chart'?chosen:events[index][0])
 try{history.replaceState(null,'',url)}catch{}
}
let started=false
const settings=new URLSearchParams(location.search)
const directChart=location.pathname.includes('/yearbook')
const initialYear=Number(settings.get('year'))||(directChart?967:907)
const atYear=Math.min(979,Math.max(902,Math.floor(initialYear)))
go(Math.max(0,events.findLastIndex(([y])=>y<=atYear)))
if((settings.get('view')||(directChart?'chart':'map'))==='chart'){
 switchTo('chart');selectYear(atYear)
}
if(settings.get('guide')==='1')primer()
started=true
