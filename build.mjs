import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
const root=path.resolve(process.argv[2]||'node_modules')
const {rolldown}=await import(pathToFileURL(path.join(root,'rolldown/dist/index.mjs')))
const bundle=await rolldown({input:'main.js',resolve:{alias:{three:path.join(root,'three/build/three.module.js')}}})
const {output}=await bundle.generate({format:'iife',minify:true})
const license=fs.readFileSync(path.join(root,'three/LICENSE'),'utf8')
fs.mkdirSync('审阅',{recursive:true})
fs.writeFileSync('审阅/index.html',fs.readFileSync('page.html','utf8').replace('/*EXTRA*/',()=>fs.readFileSync('practice.css','utf8')).replace('/*APP*/',()=> '/*\n'+license+'*/\n'+output[0].code.replaceAll(/<\/script/gi,'<\\/script')))
await bundle.close()
fs.writeFileSync('审阅/worker.js',fs.readFileSync('worker.js','utf8').replace('__VERSION__',Date.now()))
fs.writeFileSync('审阅/icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#0969df"/><path d="M12 50 Q31 8 50 50 T88 50" stroke="white" stroke-width="7" fill="none"/></svg>')
fs.writeFileSync('审阅/manifest.webmanifest',JSON.stringify({name:'EMC Lab 实战训练',short_name:'EMC Lab',start_url:'./index.html',display:'standalone',theme_color:'#0969df',background_color:'#ffffff',icons:[{src:'./icon.svg',sizes:'any',type:'image/svg+xml'}]}))

await import('./guide.mjs')
