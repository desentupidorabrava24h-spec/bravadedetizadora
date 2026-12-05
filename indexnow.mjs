import fs from 'node:fs';
const root='https://bravadedetizadora.com.br';
const key='6f3e91b08a1c4d2e9f77a41bc28d55e4';
const keyLocation=root+'/indexnow-key.txt';
if(!fs.existsSync('manifest.json')) throw new Error('manifest.json não encontrado. Execute npm test antes.');
const manifest=JSON.parse(fs.readFileSync('manifest.json','utf8'));
const urlList=(manifest.indexablePages||manifest.pages).map(path=>root+path);
const response=await fetch('https://api.indexnow.org/indexnow',{
  method:'POST',
  headers:{'content-type':'application/json; charset=utf-8'},
  body:JSON.stringify({host:'bravadedetizadora.com.br',key,keyLocation,urlList})
});
console.log('IndexNow HTTP '+response.status);
if(!response.ok) throw new Error('IndexNow rejeitou o envio: '+response.status+' '+await response.text());
console.log('IndexNow: '+urlList.length+' URLs notificadas.');
