import fs from 'node:fs';
import assert from 'node:assert/strict';
const m=JSON.parse(fs.readFileSync('manifest.json'));
const titles=new Set(),descs=new Set(),paths=new Set(m.pages);
assert.equal(paths.size,m.pages.length,'Rotas duplicadas');
for(const p of m.pages){
 const h=fs.readFileSync('dist'+(p==='/'?'/index.html':p+'.html'),'utf8');
 assert.equal((h.match(/<h1>/g)||[]).length,1,p+' H1');
 assert(h.includes('<link rel="canonical" href="'+m.root+p+'">'),p+' canonical');
 const title=h.match(/<title>(.*?)<\/title>/)[1];
 const desc=h.match(/<meta name="description" content="([^"]+)"/)[1];
 assert(!titles.has(title),p+' título duplicado');titles.add(title);
 assert(!descs.has(desc),p+' descrição duplicada');descs.add(desc);
 assert(h.includes('name="robots" content="'+(m.live&&!m.review.includes(p)?'index, follow':'noindex, follow')+'"'),p+' robots');
 JSON.parse(h.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
 for(const [,href] of h.matchAll(/href="(\/[^"]*)"/g)){const dest=href.split('#')[0];assert(paths.has(dest)||fs.existsSync('dist'+dest),p+' link quebrado '+href);}
}
for(const name of ['404.html','robots.txt','sitemap.xml','sitemap-servicos.xml','sitemap-territorios.xml','sitemap-guias.xml','sitemap-institucional.xml'])assert(fs.existsSync('dist/'+name),name);
const all=fs.readFileSync('dist/sitemap-todos.xml','utf8');
assert.equal((all.match(/<url>/g)||[]).length,m.live?m.pages.length-m.review.length:0);
console.log('Auditoria estática: '+m.pages.length+' páginas verificadas');
