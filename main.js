import {startIntro} from './intro.js'
import {startPractice} from './practice.js'
const params=new URLSearchParams(location.search)
if(params.get('mode')==='basics'){
 document.body.className='intro'
 startIntro()
}else startPractice(params)
if(location.protocol.startsWith('http')&&'serviceWorker' in navigator){
 const link=document.createElement('link')
 link.rel='manifest';link.href='./manifest.webmanifest';document.head.append(link)
 navigator.serviceWorker.register('./worker.js').catch(console.warn)
}

