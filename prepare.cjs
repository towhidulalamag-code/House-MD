const fs=require('fs'),read=p=>fs.readFileSync('archive/'+p,'utf8').replace(/\r/g,'')
const list={}
for(let section of read('context.md').split('### [').slice(1)){
let [line,,note]=section.split('\n'),id=line.slice(0,2),svg=read(id+'.svg')
let rects=[...svg.matchAll(/<rect x="(-?\d+)" y="(\d+)" width="(\d+)" height="(\d+)" rx="(\d+)" fill="(.*?)"/g)].map(m=>[...m.slice(1,5).map(Number),m[6]])
let furniture=[...section.matchAll(/^\| (Bed|Desk|Wardrobe) \| (.*) \|$/gm)].map(m=>{let a=m[2].split(' | '),r=a.slice(0,4).map(Number);if(!rects.some(b=>r.every((n,i)=>n===b[i])))throw Error(id);return [...r,a[4]==='Sliding fronts'?(r[2]===600?'W':r[1]?'S':'N'):a[4]]})
let walls=[...svg.matchAll(/d="M([\d -]+)"/g)].map(m=>m[1].split(' ').map(Number))
list[id]={name:line.split(' · ')[1].split(']')[0],note,room:rects[0].slice(2,4),walls,furniture,reserves:rects.filter(r=>['#d89051','#c6ad8b'].includes(r[4])),extension:rects.find(r=>r[0]===-900)?.[3]||0}
}
if(Object.keys(list).length!==9)throw Error('Missing plan')
fs.writeFileSync('plans.js','export default '+JSON.stringify(list,null,2))
console.log('Verified 27 footprints across nine plans')
