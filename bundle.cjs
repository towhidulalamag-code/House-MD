const fs=require('fs'),read=f=>fs.readFileSync(f+'.js','utf8')
function vendor(f,n){
 let s=read('vendor/'+f).replace(/import\s*({[^}]+}) from [^;]+;/,'const $1=T;')
 return 'const '+n+'=(()=>{'+s.replace(/export\s*{([^}]+)};/g,(_,a)=>'return {' + a.replace(/(\w+) as (\w+)/g,'$2:$1')+'};')+'\n})();\n'
}
fs.writeFileSync('studio.js','(()=>{\n'+vendor('three','T')+vendor('orbit','{OrbitControls}')+vendor('round','{RoundedBoxGeometry}')+'function createScene(){\n'+read('scene').replace(/^import .*$/gm,'').replaceAll('export function','function')+'\nreturn {view,light,build}}\n'+read('plans').replace('export default','const plans=')+';\n'+read('app').replace(/^import .*$/gm,'').replace("await import('./scene.js')",'createScene()')+'\n})();')
