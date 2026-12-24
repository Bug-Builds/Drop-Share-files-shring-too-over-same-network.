/* The coastal path. All drawings are local SVG. Build shapes once, animate joints only. */
(()=>{
const stage=document.getElementById('promenade')
if(!stage)return
const {sin,cos,PI,abs,max,min}=Math, tau=2*PI
let motions=[],period=-1,side,seed
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const ink='#28253e',skin='#ffc598',hair='#352736'
const group=(transform,art)=>'<g transform="'+transform+'">'+art+'</g>'
const at=(x,y,art,scale=1)=>group('translate('+x+' '+y+') scale('+scale+')',art)
const path=(d,c,l='none',w=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+l+'" stroke-width="'+w+'"/>'
const line=(d,c,w=1)=>path(d,'none',c,w)
const oval=(x,y,rx,ry,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>'
const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const move=(fn,art,key='transform')=>{
 const id='motion'+motions.length
 motions.push({id,fn,key})
 return '<g id="'+id+'" '+key+'="'+fn(0)+'">'+art+'</g>'
}
const tr=(x,y)=>'translate('+x.toFixed(2)+' '+y.toFixed(2)+')'
const rot=(r,x=0,y=0)=>'rotate('+r.toFixed(2)+' '+x+' '+y+')'
const mirror=(d)=>' scale('+d+' 1)'
const glow=(x,y,r)=>oval(x,y,r,r,'url(#light'+side+')')
function lantern(x,y,scale=1){
 return at(x,y,glow(0,0,31)+line('M0 -18v9M0 10v6','#753738',2)+oval(0,0,8,11,'#f65c35')+oval(0,0,5,10,'#ffb142')+oval(-1,0,2.4,9,'#ffec97')+rect(-4,-11,8,3,ink)+rect(-4,9,8,3,ink),scale)
}
function child(tone,girl,kind,phase){
 const school=kind==='school',summer=kind==='kick',walk=school||kind==='walk',lamp=kind==='walk',night=kind==='stars'
 const stride=t=>sin(t*(school?6:4.6)+phase)
 const kick=t=>Math.pow(max(0,cos(t*PI/1.7+phase)),19)
 const shift=t=>walk?-2*abs(stride(t)):summer?-2*kick(t):sin(t*2)*.8
 function leg(dir){
 const shoe=path('M-4 -5L3 -5Q5 -2 10 -2L11 2H-4Z',tone,ink,1.1)+rect(-4,1,15,2,'#fff8de',1)
 const shin=line('M0 0L0 15',ink,8)+line('M0 0L0 15',skin,6)+line('M0 9V16','#fff6de',7)+at(0,17,shoe)
 const bend=move(t=>rot(walk?32*max(0,dir*stride(t)):summer&&dir===1?10*(1-kick(t)):3),shin)
 return at(0,-34,move(t=>rot(walk?-30*stride(t)*dir:summer&&dir===1?-54*kick(t):dir*9),
 line('M0 0V16',ink,9)+line('M0 0V16',skin,7)+at(0,16,bend)))
 }
 function arm(dir){
 const swing=t=>night?(dir>0?-137:12):lamp&&dir===1?-64:walk?dir*stride(t)*33:summer?dir*(22+20*kick(t)):-8
 const hand=oval(0,20,3.5,4,skin)
 return at(0,-54,move(t=>rot(swing(t)),line('M0 0L0 19',ink,7.5)+line('M0 0L0 19',skin,5.6)+hand+
 path('M-4 -1Q-4 -6 3 -4L5 9H-5Z',tone,ink,1.1)))
 }
 const pony=girl?move(t=>rot(8*sin(t*4),-11,-73),path('M-9 -76Q-22 -88 -25 -70Q-26 -60 -33 -62Q-20 -49 -16 -66Q-14 -72 -9 -69Z',hair,ink)+oval(-13,-74,3,4,tone)):''
 const head=pony+path('M-11 -77Q10 -89 14 -73L14 -68L16 -66L14 -65Q14 -57 5 -57L-3 -57L-8 -63Z',skin,ink)+
 path('M-11 -59Q-23 -80 -7 -86Q1 -93 12 -85L18 -85L15 -82Q22 -75 15 -71L10 -77L11 -70L5 -76L2 -67L-2 -64L-4 -59Z',hair,ink)+
 path('M-13 -76Q-9 -86 4 -85Q-4 -84 -6 -79l-2 -2Z','#80505b')+oval(-3,-66,3,3.5,skin)+
 move(t=>tr(9,-68)+' scale(1 '+(sin(t*2+phase)>.993?.12:1)+')',oval(0,0,1.85,3,ink)+oval(.5,-1,.7,.8,'white'))+
 oval(8,-63,3,1.6,'#f49484')+line('M11 -61q1 1 2 -1',ink,.8)+
 (school?path('M-16 -79Q-9 -98 9 -87L14 -80H22Q10 -76 -16 -79Z','#ffca51',ink):'')
 const pack=school?rect(-17,-56,10,23,girl?'#ca4556':'#305787',3)+line('M-14 -46h5','#f3cca3',1.5):''
 const shirt=path('M-7 -57Q1 -61 7 -55L10 -35L-10 -34Z',tone,ink)+path('M-7 -55L-1 -42L9 -37L-10 -36Z','#252051', 'none').replace('fill=', 'opacity=".2" fill=')+
 path('M-4 -58L1 -51L7 -56L4 -58Z','#fff7d5')+
 path(girl?'M-9 -38L9 -38L14 -24Q0 -20 -15 -24Z':'M-9 -38L9 -38L11 -24L1 -24L0 -30L-2 -24H-11Z',girl?'#344475':'#263858',ink)
 return leg(-1)+leg(1)+move(t=>tr(0,shift(t)),arm(1)+pack+shirt+move(t=>rot(night?-24:3*sin(t*2+phase),0,-57),head)+arm(-1)+
 (lamp?at(18,-25,move(t=>rot(10*sin(t*4),0,-18),lantern(0,0,.82))):''))
}
function cat(coat,action){
 const sleep=action==='sleep'
 const tail=move(t=>rot(sleep?5*sin(t*2):17*sin(t*3),-11,-11),line(sleep?'M-11 -9Q-25 -2 -6 0':'M-12 -11Q-23 -10 -22 -26Q-21 -34 -28 -29',ink,6)+line(sleep?'M-11 -9Q-25 -2 -6 0':'M-12 -11Q-23 -10 -22 -26Q-21 -34 -28 -29',coat,4))
 const body=oval(-2,-10,16,9,ink)+oval(-2,-10,15,8,coat)+oval(2,-7,9,5,'#fff2d0')+line('M-9 -17l2 4M-4 -17l1 3','#8c5744',2)
 const legs=sleep?'':[-11,9].map((x,i)=>at(x,-10,move(t=>rot(action==='run'?sin(t*14+i*PI)*36:0),line('M0 0v9h2',coat,5)+line('M0 9h2','#fff9df',3)))).join('')
 const face=path('M-9 -3L-9 -14L-3 -9L3 -9L9 -14L9 -3Q11 8 0 8Q-11 8 -9 -3Z',coat,ink)+oval(0,4,6,3.5,'#fff5db')+
 (sleep?line('M-6 0q2 2 4 0M2 0q2 2 4 0',ink):oval(-4,0,1.4,2,ink)+oval(4,0,1.4,2,ink))+oval(0,3,1.3,1,'#db686f')+line('M-6 3l-7 -1M-6 5l-7 1M6 3l7 -1M6 5l7 1',ink,.7)
 return tail+move(t=>'scale(1 '+(1+.035*sin(t*3))+')',legs+body+at(12,sleep?-8:-17,move(t=>rot(6*sin(t*2)),face)))
}
function flowers(x,y,d){
 return group(tr(x,y)+mirror(d),repeat(32,i=>{
 const u=rand()*73,v=-rand()*34
 return line('M'+u+' 4l3 '+v,'#386852',2)+oval(u+3,v,5,3,['#6592df','#ab97e5','#ffde91','#fff0de'][i%4])+oval(u+3,v,1.7,1.5,'#fff6a8')
 }))
}
function boardwalk(){
 const edge=side==='L'?0:360
 return rect(0,114,360,4,'#33415b')+rect(0,114,360,1.4,'#ffe0aa')+rect(0,139,360,2,'#344b63')+
 repeat(7,i=>rect(i*60-2,111,5,52,'#294058',1)+rect(i*60,111,1,49,'#7594a1'))+
 path('M0 157H360V240H0Z','url(#walk'+side+')')+rect(0,157,360,2,'#ffd9ad')+
 repeat(7,i=>line('M'+(i*60)+' 159l'+((i-3)*8)+' 81','#433852',.8))+
 line('M0 184H360M0 215H360','#604960',1)+flowers(edge,206,side==='L'?1:-1)
}
function story(n){
 const left=side==='L'
 const shade=(x,y,r=17)=>oval(x,y,r,3,'#17204766')
 const pace=t=>t*46%555-90
 if(n===0&&left)return move(t=>tr(pace(t),166),shade(0,0)+child('#8dcaff',false,'school',0))+
 move(t=>tr(pace(t)-58,171),shade(0,0)+at(0,0,child('#fff0d7',true,'school',1.8),.92))
 if(n===0)return rect(55,135,53,28,'#b37856',2)+rect(50,132,63,6,'#e3a670',2)+at(81,132,cat('#efa644','sit'))+
 move(t=>tr(140+sin(t*1.3)*32,88+cos(3*t)*14),move(t=>'scale('+(.3+.7*abs(sin(11*t)))+' 1)',path('M0 0Q-14 -11 -8 3Q-6 9 0 2Q8 10 10 -4Q10 -9 0 0','#ffe376',ink)))+
 move(t=>tr(270,166)+mirror(-1),shade(0,0)+child('#ef8082',true,'stars',2))
 if(n===1&&left)return shade(61,165)+shade(293,165)+at(61,165,child('#ff645a',false,'kick',0))+
 group('translate(293 165) scale(-1 1)',child('#fff2a0',true,'kick',PI))+
 move(t=>tr(177-82*cos(t*PI/1.7),165),shade(0,0,10))+
 move(t=>tr(177-82*cos(t*PI/1.7),144-57*abs(sin(t*PI/1.7)))+rot(330*sin(t*PI/1.7)),oval(0,0,11,11,ink)+oval(0,0,10,10,'#fff8df')+path('M-4 -2L0 -5L5 -2L3 4H-3ZM-10 -2l3 2 -1 6ZM6 -8l-1 4 5 1Z','#324c91'))
 if(n===1)return move(t=>tr(172+108*sin(t*1.3),161-8*abs(sin(t*7)))+mirror(cos(t*1.3)<0?-1:1),cat('#e99737','run'))+
 move(t=>tr(172+112*sin(t*1.3+.35),145-12*abs(cos(t*5))),oval(0,0,6,6,'#ff7079')+line('M-4 -3q3 5 9 4','#ffd9b8',2))+
 at(296,115,cat('#faf0db','sit'))
 if(n===2&&left)return move(t=>tr(450-t*31%550,165)+mirror(-1),shade(0,0)+child('#e46662',true,'walk',0))+
 move(t=>tr(510-t*31%550,170)+mirror(-1),shade(0,0)+at(0,0,child('#74b4cb',false,'walk',1),.9))
 if(n===2)return repeat(3,i=>rect(25+126*i,151-i*14,56,50,'#674854',3)+rect(22+126*i,147-i*14,62,6,'#af7860',2))+
 repeat(2,i=>move(t=>{
 const u=(t/1.55+i*.16)%2,k=Math.floor(u),a=min(1,(u-k)*1.82),dir=k===0?1:-1
 const j=i+k+dir*a
 return tr(53+j*126,147-j*14-(42+9*i)*4*a*(1-a))+mirror(dir)
 },cat(i?'#fff0d0':'#e59a36','jump')))
 if(left)return shade(99,165)+at(99,165,child('#79b0ef',true,'stars',0))+
 line('M161 121l-23 44M161 121l25 44M161 121v43','#282945',4)+
 move(t=>rot(-31+4*sin(t),161,121),line('M132 121H200',ink,14)+line('M139 121H195','#84a6b6',11)+rect(193,110,7,21,ink)+rect(200,113,2,16,'#80dfff'))+
 at(255,165,cat('#ffd186','sleep'),1.28)
 return rect(67,142,208,22,'#4b3540',4)+rect(60,138,222,9,'#ac6951',4)+rect(74,149,9,22,ink)+rect(251,149,9,22,ink)+
 at(130,138,cat('#efa745','sleep'),1.36)+group('translate(187 138) scale(-1.29 1.29)',cat('#ffeeda','sleep'))+
 at(242,122,lantern(0,0,1.25))
}
function pineArt(i){const x=i*9,y=89+sin(i)*5;return at(x,y,path('M-11 10Q-10 -6 1 -5Q11 -8 12 12Z',i%2?'#517b70':'#598575'))}
function distance(n){
 if(n===0&&side==='R'){
 const coach=rect(0,0,47,14,'#fff5df',2)+rect(0,8,47,6,'#bf4e3e',1)+repeat(6,i=>rect(3+i*7,2,5,5,'#36618b',1))+line('M1 10h45','#fca544')
 return rect(0,57,360,3,'#3f5068')+repeat(7,i=>at(i*57,60,path('M0 0H57V45H54V30C54 -2 5 -2 5 30V45H0Z','#707585')))+path('M0 92Q31 80 68 94T142 93T243 92T360 88V159H0Z','#45676c')+repeat(40,i=>pineArt(i))+
 move(t=>tr(370-(t*62+680)%890,43),repeat(3,i=>at(i*48,0,coach)))
 }
 if(n===0||n===1)return repeat(3,i=>move(t=>tr((t*(12+2*i)+52*i)%425-40,35+sin(t+i)*6+i*6),move(t=>'scale(1 '+cos(t*3+i)+')',line('M-8 -4Q-2 -4 0 0Q4 -5 9 -4',ink,1.7))))
 return ''
}
function draw(n,el){
 side=el.dataset.bank;seed=side==='L'?112:54
 const dusk=n>=2,night=n===3
 const bg=night?'#333753':dusk?'#ae7065':'#d9b294'
 const tint=night?'#1b2859':dusk?'#70324a':'#435b7d'
 const defs='<defs><linearGradient id="walk'+side+'" x2="0" y2="1"><stop stop-color="'+bg+'"/><stop offset="1" stop-color="'+tint+'"/></linearGradient><radialGradient id="light'+side+'"><stop stop-color="#ffb134" stop-opacity=".68"/><stop offset="1" stop-color="#ffab41" stop-opacity="0"/></radialGradient></defs>'
 const lights=dusk?line('M0 12Q180 60 360 12',ink,1.2)+repeat(7,i=>{
 const x=24+i*52,y=12+96*(x/360)*(1-x/360)
 return at(x,y,move(t=>rot(6*sin(t*1.9+i*.71)),lantern(0,12,.73)))
 }):''
 const bugs=night?repeat(13,i=>{
 const x=rand()*330,y=58+rand()*109
 return move(t=>tr(x+sin(t+i)*9,y+cos(t*1.2+i)*6),move(t=>.52+.47*cos(t*2+i),glow(0,0,7)+oval(0,0,1.3,1.3,'#fff9a3'),'opacity'))
 }):''
 const markup=defs+distance(n)+boardwalk()+story(n)+lights+bugs;el.innerHTML=markup
}
let paused=false,seen=true,time=0,frame=0,last=0
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
function render(){
 const n=Number(document.documentElement.dataset.scene)||0
 if(n!==period){
 period=n;motions=[];time=[5.7,.5,7,0][n]
 for(const el of stage.querySelectorAll('svg'))draw(n,el)
 for(const m of motions)m.el=document.getElementById(m.id)
 }
 for(const m of motions)m.el.setAttribute(m.key,m.fn(time))
}
function tick(now){
 if(now-last>=40){time+=min(.1,(now-last)/1000);last=now;render()}
 frame=requestAnimationFrame(tick)
}
const button=document.getElementById('lifeToggle')
function sync(){
 cancelAnimationFrame(frame);last=performance.now()
 const quiet=paused||reduce.matches
 document.documentElement.classList.toggle('sceneQuiet',quiet)
 button.textContent=reduce.matches?'Reduced motion':paused?'Play scenery':'Pause scenery'
 button.disabled=reduce.matches
 render()
 if(!quiet&&seen&&!document.hidden)frame=requestAnimationFrame(tick)
}
button.onclick=()=>{paused=!paused;sync()}
reduce.addEventListener?.('change',sync)
document.addEventListener('visibilitychange',sync)
if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(entries=>{seen=entries[0].isIntersecting;sync()}).observe(stage)
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-scene']})
sync()
})()
