import plans from './plans.js'
const $=id=>document.getElementById(id)
const palette=[['Ivory','Smoked oak','Olive','#f4efe6','#886149','#737c61'],['Chalk','Pale oak','Sage','#f5f2ea','#d1ae86','#aab8a3'],['Linen','Light ash','Mist blue','#f3eee3','#dec9a9','#bacad0']]
const defaults=['1A','2B','3B'],names=['Upper room','Bed 2','Bed 3']
let id=plans[location.hash.slice(1)]?location.hash.slice(1):'2B',mode='Orbit',night=false,engine
function tabs(node,items,active,fn){
 $(node).replaceChildren(...items.map(x=>{let b=document.createElement('button');b.textContent=x;b.className=x===active?'on':'';b.setAttribute('aria-pressed',x===active);b.onclick=()=>fn(x);return b}))
}
function camera(v){
 mode=v;badge.textContent=id+' / '+(['Orbit','Plan'].includes(v)?(id[0]==='1'?'Estimated shell':'Plan study'):v+' detail');let flat=v==='Plan'
 $('drawing').hidden=!flat;$('canvas').hidden=flat;$('light').hidden=flat;$('reset').disabled=flat
 tabs('views',engine?['Orbit','Bed','Desk','Storage','Plan']:['Plan'],v,camera)
 if(!flat)engine.view(v)
}
function show(n){
 id=n;history.replaceState(null,'','#'+n)
 const i=n[0]-1,p=plans[n],pal=palette[i]
 tabs('rooms',names,names[i],x=>show(defaults[names.indexOf(x)]))
 tabs('layouts',['A','B','C'].map(x=>n[0]+x),n,show)
 $('name').textContent=names[i];$('status').textContent=defaults.includes(n)?'Recommended · provisional':'Alternative · provisional'
 $('size').textContent=(i?'Plan label · ':'Estimated · ')+p.room.join(' × ')+' mm'
 $('badge').textContent=n+'  /  '+(i?'Plan study':'Estimated shell')
 $('title').textContent=p.name;$('notes').textContent=p.note
 $('limits').textContent=['Main footprint estimated from plan scale. The L cabinet may be fixed. The small existing cabinet is marked only as a footprint.','Printed 11′1″ × 11′10″. Verify the left veranda and toilet route.','Printed 8′7″ × 11′10″. Check swing at the upper left entrance.'][i]+' Ceiling, windows, recesses and door swings require verification.'
 $('sizes').innerHTML=[...p.furniture.map(([x,y,w,d],j)=>[Math[j?'max':'min'](w,d),Math[j?'min':'max'](w,d),[1000,740,2200][j]]),[Math.max(...p.furniture[1].slice(2,4)),240,25]].map((a,j)=>'<div class="row">'+['Bed','Desk','Wardrobe','Shelf × 2'][j]+'<span>'+a.join(' × ')+'</span></div>').join('')
 $('colors').innerHTML=pal.slice(0,3).map((s,j)=>'<div><i style="background:'+pal[j+3]+'"></i>'+s+'</div>').join('')
 $('drawing').src='archive/'+n+'.svg'
 if(engine)engine.build(p,pal.slice(3))
 camera(engine?mode:'Plan')
}
$('light').onclick=()=>{night=!night;engine.light(night);$('light').textContent=night?'☾ Evening':'☼ Daylight'}
$('reset').onclick=()=>camera(mode)
const dialog=document.querySelector('dialog')
$('sources').onclick=()=>dialog.showModal();$('close').onclick=()=>dialog.close()
try{engine=await import('./scene.js')}catch(e){console.error(e);$('fallback').hidden=false}
show(id)

