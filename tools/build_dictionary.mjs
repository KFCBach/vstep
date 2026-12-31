// Rebuilds dictionary/*.json from two npm packages: Vietnamese from @langle/en-vi, English from wordnet-db.
// Only needed to update the data. In an empty folder: npm install @langle/en-vi@2026.1224.2 wordnet-db@3.1.14
// then: node tools/build_dictionary.mjs that-folder/node_modules
import{readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const from=process.argv[2],out=join(import.meta.dirname,'../dictionary');
const viFile=n=>JSON.parse(readFileSync(join(from,'@langle/en-vi',n)));
const VI={...viFile('dict-1.json'),...viFile('dict-2.json')};
const EN={}; // {word: {pos: [[meaning, example, synonyms]]}}, most common meaning first
for(const[file,pos]of[['noun','noun'],['verb','verb'],['adj','adjective'],['adv','adverb']]){
  const data=readFileSync(join(from,'wordnet-db/dict/data.'+file));
  for(const line of readFileSync(join(from,'wordnet-db/dict/index.'+file),'utf8').split('\n')){
    if(!line||line[0]===' ')continue;
    const f=line.trim().split(' '),w=f[0].replaceAll('_',' '),count=+f[2];
    if(!Object.hasOwn(VI,w))continue;
    const senses=f.slice(-count).map(at=>{
      const s=data.subarray(+at,data.indexOf(10,+at)).toString(),[head,...rest]=s.split(' | '),h=head.split(' '),gloss=rest.join(' | ').trim();
      const names=Array.from({length:parseInt(h[3],16)},(_,i)=>h[4+i*2].replace(/\(\w+\)$/,'').replaceAll('_',' '));
      if(!names.includes(w))return; // a name such as May or China
      const q=gloss.search(/;?\s*"/),def=(q<0?gloss:gloss.slice(0,q)).trim();
      const ex=[...gloss.matchAll(/"([^"]+)"/g)].map(m=>m[1]).find(x=>x.toLowerCase().includes(w.length>4?w.slice(0,-1):w));
      return def&&[def,ex||'',names.filter(n=>n!==w).slice(0,5)];
    }).filter(Boolean),top=senses.slice(0,2);
    if(!top.some(x=>x[1]))top.push(...senses.slice(2).filter(x=>x[1]).slice(0,1)); // one with an example, if there is any
    if(top.length)(EN[w]??={})[pos]=top;
  }
}
const files=Object.fromEntries([...'abcdefghijklmnopqrstuvwxyz'].map(c=>[c,{}]));
for(const[w,[list]]of Object.entries(VI)){
  if(!/^[a-z][a-z' -]*$/.test(w))continue;
  const all=[...new Set([...list.map(x=>x[0]),...Object.keys(EN[w]||{})])].slice(0,4);
  files[w[0]][w]=all.map(pos=>{
    const mine=list.filter(x=>x[0]===pos),gloss=mine.find(x=>x[2])?.[2];
    return[pos,[...new Set(mine.flatMap(x=>x[1].split(/,\s*/)))].slice(0,5).join(', '),EN[w]?.[pos]||(gloss?[[gloss,'',[]]]:[])];
  });
}
for(const[c,d]of Object.entries(files))writeFileSync(join(out,c+'.json'),'{\n'+Object.entries(d).map(([w,e])=>JSON.stringify(w)+':'+JSON.stringify(e)).join(',\n')+'\n}\n');
