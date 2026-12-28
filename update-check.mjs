import {chromium} from 'playwright'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import fs from 'node:fs'
import os from 'node:os'
import assert from 'node:assert/strict'
const dir=fs.mkdtempSync(os.tmpdir()+'/lexora-sw-')
fs.cpSync('dist',dir+'/dist',{recursive:true})
const server=spawn(process.execPath,[process.cwd()+'/serve.mjs'],{cwd:dir,env:{...process.env,PORT:'4275'}})
await once(server.stdout,'data')
const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try{
const context=await b.newContext(),p=await context.newPage()
const base='http://127.0.0.1:4275/lexora/'
await p.addInitScript(()=>localStorage.setItem("lexora.name","آوا"));
await p.goto(base+'#lesson/topic:v2-1-1')
await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
await p.getByText('آزمون ۵ سؤالی').click()
await p.locator('.option').first().click()
const selected=await p.locator('.question .selected').innerText()
const script=dir+'/dist/sw.js',old=fs.readFileSync(script,'utf8')
fs.writeFileSync(script,old.replace('lexora-','lexora-updated-'))
await p.evaluate(async()=>{let reg=await navigator.serviceWorker.ready;await reg.update()})
await p.waitForFunction(async()=>!!(await navigator.serviceWorker.ready).waiting)
console.log('PASS new version waiting; old client controlled')
await p.close()
const q=await context.newPage();await q.goto(base+'#exam/session')
await q.waitForFunction(async()=> (await caches.keys()).length===1&&(await caches.keys())[0].startsWith('lexora-updated-'))
assert.equal(await q.locator('.question .selected').innerText(),selected)
console.log('PASS cache retired, active answer restored after upgrade')
}finally{await b.close();server.kill();fs.rmSync(dir,{recursive:true})}
