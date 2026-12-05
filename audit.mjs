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

// Similaridade lexical de conteúdo principal, sem menu ou rodapé. Relatório interno; não equivale a aprovação editorial.
const inventory=JSON.parse(fs.readFileSync('editorial-inventory.json'));
assert.equal(inventory.length,397);
const texts=inventory.map(item=>{const html=fs.readFileSync('dist'+item.path+'.html','utf8');const body=html.match(/<article>([\s\S]*?)<\/article>/)[1].replace(/<[^>]+>/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const tokens=body.match(/[a-z0-9]+/g)||[];return {path:item.path,grams:new Set(tokens.slice(0,-4).map((_,i)=>tokens.slice(i,i+5).join(' ')))};});
const nearest=texts.map(x=>({path:x.path,similarity:0,nearest:null}));
for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){const a=texts[i].grams,b=texts[j].grams;let overlap=0;for(const g of a)if(b.has(g))overlap++;const score=overlap/(a.size+b.size-overlap||1);if(score>nearest[i].similarity)Object.assign(nearest[i],{similarity:score,nearest:texts[j].path});if(score>nearest[j].similarity)Object.assign(nearest[j],{similarity:score,nearest:texts[i].path});}
const flagged=nearest.filter(x=>x.similarity>=0.65);
fs.writeFileSync('editorial-similarity.json',JSON.stringify({method:'Jaccard de sequências de cinco palavras',threshold:0.65,total:nearest.length,flagged:flagged.length,pages:nearest},null,2));
console.log('Auditoria editorial: '+nearest.length+' páginas, '+flagged.length+' com similaridade >= 0.65; cobertura local ainda não comprovada.');
