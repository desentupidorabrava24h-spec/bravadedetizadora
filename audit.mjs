import fs from 'node:fs';
import assert from 'node:assert/strict';

const m=JSON.parse(fs.readFileSync('manifest.json','utf8'));
const allPaths=new Set(m.pages);
const review=new Set(m.review);
const indexable=m.pages.filter(p=>!review.has(p));
assert.equal(allPaths.size,m.pages.length,'Rotas duplicadas');
assert.deepEqual(m.indexablePages,indexable,'Manifesto de indexáveis divergente');
assert.equal(m.indexablePages.length+m.review.length,m.pages.length,'Contagem de indexação inconsistente');
assert.equal(m.pages.length,454,'O site deve manter as 454 rotas previstas');
assert.equal(m.indexablePages.length,454,'Todas as 454 rotas devem estar liberadas para indexação');
assert.equal(m.review.length,0,'Nenhuma rota pode ser marcada com noindex/review');

const titles=new Set(),descs=new Set(),graph=new Map();
let canonicalCount=0,noindexCount=0,indexCount=0;
for(const p of m.pages){
  const file='dist'+(p==='/'?'/index.html':p+'.html');
  assert(fs.existsSync(file),p+' HTML ausente');
  const h=fs.readFileSync(file,'utf8');
  assert.equal((h.match(/<h1>/g)||[]).length,1,p+' H1');
  assert(h.includes('<link rel="canonical" href="'+m.root+p+'">'),p+' canonical incorreto');
  canonicalCount++;
  assert(h.includes('<meta property="og:url" content="'+m.root+p+'">'),p+' og:url incorreto');
  const expectedRobots=review.has(p)?'noindex, follow':'index, follow';
  assert(h.includes('<meta name="robots" content="'+expectedRobots+'">'),p+' robots divergente');
  if(review.has(p))noindexCount++;else indexCount++;
  const title=h.match(/<title>(.*?)<\/title>/)?.[1];
  const desc=h.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(title&&desc,p+' título ou descrição ausente');
  assert(desc.length>=110&&desc.length<=160,p+' meta description fora da faixa recomendada: '+desc.length);
  assert(!titles.has(title),p+' título duplicado'); titles.add(title);
  assert(!descs.has(desc),p+' descrição duplicada'); descs.add(desc);
  const jsonld=h.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1];
  assert(jsonld,p+' JSON-LD ausente');
  const schema=JSON.parse(jsonld);
  assert(schema['@graph'].some(x=>x['@type']==='WebPage'&&x.url===m.root+p),p+' JSON-LD URL divergente');
  const local=[];
  for(const [,href] of h.matchAll(/href="(\/[^"]*)"/g)){
    const dest=href.split(/[?#]/)[0]||'/';
    assert(allPaths.has(dest)||fs.existsSync('dist'+dest),p+' link interno quebrado '+href);
    if(allPaths.has(dest))local.push(dest);
  }
  graph.set(p,local);
}
const seen=new Set(['/']),queue=['/'];
while(queue.length){const p=queue.shift();for(const dest of graph.get(p)||[])if(!seen.has(dest)){seen.add(dest);queue.push(dest);}}
const orphans=m.pages.filter(p=>!seen.has(p));
assert.equal(orphans.length,0,'Páginas órfãs: '+orphans.join(', '));

const sitemap=fs.readFileSync('dist/sitemap.xml','utf8');
assert(sitemap.includes('<urlset '),'sitemap.xml deve ser urlset único, não sitemap index');
const sitemapUrls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]);
assert.equal(new Set(sitemapUrls).size,sitemapUrls.length,'URLs duplicadas no sitemap');
assert.deepEqual(sitemapUrls,indexable.map(p=>m.root+p),'Sitemap deve conter todas e somente as URLs indexáveis');
assert(!sitemap.includes('www.bravadedetizadora.com.br'),'WWW no sitemap');
assert(fs.existsSync('dist/robots.txt'),'robots.txt ausente');
const robots=fs.readFileSync('dist/robots.txt','utf8');
assert(robots.includes('User-agent: *')&&robots.includes('Allow: /'),'robots deve permitir rastreamento');
assert(robots.includes('Sitemap: '+m.root+'/sitemap.xml'),'robots sem sitemap oficial');
assert(fs.existsSync('dist/manifest.webmanifest'),'manifest web ausente');
const webmanifest=JSON.parse(fs.readFileSync('dist/manifest.webmanifest','utf8'));
assert.equal(webmanifest.start_url,'/');
const llms=fs.readFileSync('dist/llms.txt','utf8');
assert(!llms.includes('www.bravadedetizadora.com.br'),'WWW no llms.txt');
assert.equal((llms.match(/https:\/\/bravadedetizadora\.com\.br\//g)||[]).length,indexable.length,'llms.txt não cobre todas as páginas indexáveis');
for(const name of ['style.css','site.js','assets/FAVICON.jpg','assets/LOGO BRAVA DEDETIZADORA.png'])assert(fs.existsSync('dist/'+name),name+' ausente');
console.log(JSON.stringify({totalPages:m.pages.length,indexablePages:indexCount,noindexReviewPages:noindexCount,sitemapUrls:sitemapUrls.length,canonicalValidated:canonicalCount,orphanPages:orphans.length},null,2));

const inventory=JSON.parse(fs.readFileSync('editorial-inventory.json','utf8'));
assert.equal(inventory.length,397);
assert.equal(new Set(inventory.map(item=>item.path)).size,397,'Inventário editorial contém rotas duplicadas');
assert(inventory.every(item=>item.editorialStatus==='individually-authored'),'Todas as 397 combinações devem ter conteúdo individual');
assert(inventory.every(item=>item.publicationStatus==='approved-for-indexing'),'Todas as 397 combinações devem estar aprovadas para publicação');
assert(inventory.every(item=>item.requiresHumanReview===false),'Inventário não pode manter pendências de revisão humana');
assert(inventory.every(item=>m.indexablePages.includes(item.path)),'Todas as combinações devem estar liberadas para indexação');
for(const item of inventory){
  const file='dist'+item.path+'.html';
  assert(fs.existsSync(file),item.path+' HTML ausente');
  const html=fs.readFileSync(file,'utf8');
  const article=html.match(/<article[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert(article,item.path+' artigo ausente');
  const plain=article.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
  assert(plain.length>=1000,item.path+' conteúdo editorial insuficiente');
  assert((article.match(/<h2>/g)||[]).length>=3,item.path+' estrutura editorial incompleta');
  assert(!plain.includes('Exemplo de avaliação em '),item.path+' caiu no modelo genérico de cenário');
}

const texts=inventory.map(item=>{const html=fs.readFileSync('dist'+item.path+'.html','utf8');const body=html.match(/<article[^>]*>([\s\S]*?)<\/article>/)[1].replace(/<[^>]+>/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const tokens=body.match(/[a-z0-9]+/g)||[];return {path:item.path,grams:new Set(tokens.slice(0,-4).map((_,i)=>tokens.slice(i,i+5).join(' ')))};});
const nearest=texts.map(x=>({path:x.path,similarity:0,nearest:null}));
for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){const a=texts[i].grams,b=texts[j].grams;let overlap=0;for(const g of a)if(b.has(g))overlap++;const score=overlap/(a.size+b.size-overlap||1);if(score>nearest[i].similarity)Object.assign(nearest[i],{similarity:score,nearest:texts[j].path});if(score>nearest[j].similarity)Object.assign(nearest[j],{similarity:score,nearest:texts[i].path});}
const flagged=nearest.filter(x=>x.similarity>=0.65);
fs.writeFileSync('editorial-similarity.json',JSON.stringify({method:'Jaccard de sequências de cinco palavras',threshold:0.65,total:nearest.length,flagged:flagged.length,pages:nearest},null,2));
console.log('Auditoria editorial: '+nearest.length+' páginas avaliadas; '+flagged.length+' acima do limiar.');
if(flagged.length)console.log('Páginas que exigem diferenciação adicional: '+JSON.stringify(flagged.map(({path,similarity,nearest})=>({path,similarity,nearest}))));
