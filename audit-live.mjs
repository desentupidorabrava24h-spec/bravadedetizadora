import fs from 'node:fs';
import assert from 'node:assert/strict';

const origin='https://bravadedetizadora.com.br';
const manifest=JSON.parse(fs.readFileSync('manifest.json','utf8'));
const review=new Set(manifest.review);
const expected=manifest.pages;
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const request=async(url,options={})=>fetch(url,{redirect:'manual',headers:{'user-agent':'Brava-SEO-Live-Audit/1.0',...(options.headers||{})},...options});

let sitemapResponse;
for(let attempt=0;attempt<36;attempt++){
  try{
    sitemapResponse=await request(origin+'/sitemap.xml');
    if(sitemapResponse.status===200)break;
  }catch{}
  await sleep(5000);
}
assert(sitemapResponse&&sitemapResponse.status===200,'sitemap.xml não respondeu HTTP 200 após aguardar a publicação');
assert((sitemapResponse.headers.get('content-type')||'').includes('application/xml'),'sitemap.xml não foi servido como XML');
const sitemapText=await sitemapResponse.text();
assert(sitemapText.includes('<urlset '),'sitemap não é um urlset XML único');
const sitemapUrls=[...sitemapText.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const indexable=expected.filter(path=>!review.has(path));
assert.deepEqual(sitemapUrls,indexable.map(path=>origin+path),'Sitemap publicado difere do inventário indexável');
assert.equal(new Set(sitemapUrls).size,sitemapUrls.length,'Sitemap contém URLs duplicadas');

const robotsResponse=await request(origin+'/robots.txt');
assert.equal(robotsResponse.status,200,'robots.txt não respondeu HTTP 200');
const robots=await robotsResponse.text();
assert(robots.includes('Allow: /'),'robots.txt bloqueia rastreamento público');
assert(robots.includes('Sitemap: '+origin+'/sitemap.xml'),'robots.txt aponta para sitemap incorreto');

const llmsResponse=await request(origin+'/llms.txt');
assert.equal(llmsResponse.status,200,'llms.txt não respondeu HTTP 200');
const llms=await llmsResponse.text();
for(const path of indexable)assert(llms.includes(origin+path),'llms.txt não inclui '+path);
assert(!llms.includes('www.bravadedetizadora.com.br'),'llms.txt contém domínio WWW');

const manifestResponse=await request(origin+'/manifest.webmanifest');
assert.equal(manifestResponse.status,200,'manifest.webmanifest não respondeu HTTP 200');
JSON.parse(await manifestResponse.text());

const failures=[];
let checked=0;
const concurrency=12;
for(let offset=0;offset<expected.length;offset+=concurrency){
  const batch=expected.slice(offset,offset+concurrency);
  const results=await Promise.all(batch.map(async path=>{
    const url=origin+path;
    try{
      let response;
      for(let attempt=0;attempt<3;attempt++){
        response=await request(url);
        if(response.status===429||response.status>=500){await sleep(1000*(attempt+1));continue;}
        break;
      }
      if(response.status!==200)return {path,error:'HTTP '+response.status};
      const type=response.headers.get('content-type')||'';
      if(!type.includes('text/html'))return {path,error:'Content-Type '+type};
      const html=await response.text();
      if(!html.includes('<link rel="canonical" href="'+url+'">'))return {path,error:'canonical ausente ou incorreto'};
      const robotsValue=review.has(path)?'noindex, follow':'index, follow';
      if(!html.includes('<meta name="robots" content="'+robotsValue+'">'))return {path,error:'robots meta incorreto'};
      if(!html.includes('<meta property="og:url" content="'+url+'">'))return {path,error:'og:url incorreto'};
      const ld=html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1];
      if(!ld)return {path,error:'JSON-LD ausente'};
      const schema=JSON.parse(ld);
      if(!schema['@graph'].some(node=>node['@type']==='WebPage'&&node.url===url))return {path,error:'WebPage JSON-LD URL incorreta'};
      return {path,error:null};
    }catch(error){return {path,error:String(error)};}
  }));
  checked+=results.length;
  failures.push(...results.filter(x=>x.error));
}
assert.equal(failures.length,0,'Falhas HTTP/SEO nas páginas: '+JSON.stringify(failures.slice(0,30)));

const www=await request('https://www.bravadedetizadora.com.br/');
assert.equal(www.status,308,'WWW não redireciona com HTTP 308');
assert((www.headers.get('location')||'').startsWith(origin+'/'),'WWW não redireciona para o domínio oficial');

const missing=await request(origin+'/_seo-audit-page-that-does-not-exist');
assert.equal(missing.status,404,'URL inexistente não retorna HTTP 404');

console.log(JSON.stringify({
  livePagesChecked:checked,
  http200Pages:checked,
  canonicalValidated:checked,
  sitemapUrls:sitemapUrls.length,
  indexablePages:indexable.length,
  noindexReviewPages:review.size,
  wwwRedirectStatus:www.status,
  notFoundStatus:missing.status,
  failures:failures.length
},null,2));
