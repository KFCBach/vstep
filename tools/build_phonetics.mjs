// Rebuilds dictionary/ipa/*.json: {word: [UK, US]}, one file per first letter. Run build_dictionary.mjs first.
// In an empty folder: npm install britfone@100.0.1 ipa-dict@1.0.3 @langle/en@2026.1224.2
// and: pip install --no-deps --ignore-requires-python --target node_modules misaki==0.9.4
// then: node tools/build_phonetics.mjs that-folder/node_modules
// Do not use ipa-dict's en_UK list: it comes from a GPL project, which does not fit this folder's licence.
import{readFileSync,writeFileSync,mkdirSync}from'node:fs';
import{createRequire}from'node:module';
import{join}from'node:path';
const from=process.argv[2],dir=join(import.meta.dirname,'../dictionary'),out=join(dir,'ipa');
const list=n=>{const m=createRequire(import.meta.url)(join(from,'ipa-dict/lib',n));return m.default||m};
const brit=new Map(); // lines such as: RECORD(1), ɹ ˈɛ k ɔː d
for(const l of readFileSync(join(from,'britfone/britfone.main.3.0.1.csv'),'utf8').split('\n')){
  const i=l.indexOf(', ');if(i<1)continue;
  const w=l.slice(0,i).toLowerCase().replace(/\(\d\)$/,'');
  brit.set(w,[...(brit.get(w)||[]),l.slice(i+2).replace(/\s/g,'').replaceAll('ɐ','ʌ')]);
}
// misaki writes long vowels as capitals, and gives a word such as record one entry for each part of speech
const SIGN={A:'eɪ',I:'aɪ',W:'aʊ',Y:'ɔɪ',Q:'əʊ','ʤ':'dʒ','ʧ':'tʃ','ᵊ':'ə',a:'æ'};
for(const[w,v]of Object.entries(JSON.parse(readFileSync(join(from,'misaki/data/gb_gold.json')))))if(w===w.toLowerCase()&&!brit.has(w))brit.set(w,[...new Set([v].flat().flatMap(x=>typeof x==='string'?x:Object.values(x)).filter(Boolean))].map(x=>x.replace(/[AIWYQʤʧᵊa]/g,c=>SIGN[c])));
// regular endings: repairing, volunteers, wanted
function ending(w){
  const m=w.match(/^(.+?)(s|es|ed|d|ing)$/);if(!m)return;
  const[,stem,end]=m,cut=stem.replace(/(.)\1$/,'$1');
  for(const b of[stem,stem+'e',cut,stem.replace(/i$/,'y')])if(brit.has(b)&&b.length>2)return brit.get(b).map(p=>{
    const z=p.at(-1),link=/re?$/.test(b)&&/[əː]$/.test(p)?'ɹ':'';
    return p+(end==='ing'?link+'ɪŋ':/s$/.test(end)?/[szʃʒ]/.test(z)?'ɪz':/[ptkfθ]/.test(z)?'s':'z':/[td]/.test(z)?'ɪd':/[pkfθsʃ]/.test(z)?'t':'d')});
}
const us=list('en_US.js'),wiki=JSON.parse(readFileSync(join(from,'@langle/en/ipa.json')));
const VOWEL='[aeiouæɑɒɔəɛɜɪʊʌɝɚ]',ONSET=/(?:s[ptk]?[rlwj]?|[pbtdkɡfvθʃ][rlwj]?|[mnh]j?|tʃ|dʒ|[ðzʒrlwj])$/;
// one style for every source, close to learner's dictionaries: /ˈneɪbə/, /ˈneɪbɚ/, and no stress mark on one-syllable words
function tidy(s,american,weak){
  s=s.trim().replace(/[/.\u200d\u032f\u0361()]/g,'').replaceAll('ɹ','r').replaceAll('ɫ','l').replaceAll('g','ɡ').replaceAll('ɛː','eə').replaceAll('ɝ','ɚ').replace(/([lmn])\u0329/g,'ə$1');
  // some sources put the stress just before the vowel; it belongs before the whole syllable
  s=s.replace(new RegExp('([^ˈˌ'+VOWEL.slice(1,-1)+'ː]+)([ˈˌ])(?='+VOWEL+')','g'),(_,c,mark,at)=>{const n=at?(c.match(ONSET)?.[0].length||0):c.length;return c.slice(0,c.length-n)+mark+c.slice(c.length-n)});
  s=s.replace(/sˈ(?=[ptk])/g,'ˈs').replace(/([mfvbpkh])ˈ(?=j)/g,'ˈ$1');
  const main=s.lastIndexOf('ˈ');
  if(main>=0)s=s.slice(0,main).replaceAll('ˈ','ˌ')+s.slice(main).replaceAll('ˌ','');
  if(syllables(s.slice(0,main))<2)s=s.replace(/^ˌ/,'');
  if(syllables(s)<2)s=s.replace(/[ˈˌ]/g,'');
  if(american){
    const C='[^ˈˌ'+VOWEL.slice(1,-1)+']*',strong=new RegExp('('+(/ˈ/.test(s)?'[ˈˌ]':'^')+C+')(ɚ|[iə](?!'+VOWEL+'))','g');
    if(!weak)s=s.replace(strong,(_,a,v)=>a+{i:'iː','ə':'ʌ','ɚ':'ɝː'}[v]);
    s=s.replace(new RegExp('ɚˈ(?='+VOWEL+')'),'əˈr').replace(/i(?=ˈ)/g,'ɪ').replace(/ɔ(?!ɪ)/g,'ɔː').replaceAll('ɑ','ɑː').replaceAll('u','uː').replaceAll('ːː','ː');
  }
  return s.replaceAll('ɛ','e');
}
const syllables=s=>(s.match(/aɪ|aʊ|[eɛ]ɪ|ɔɪ|əʊ|oʊ|[ɪeɛʊ]ə|[aeiouæɑɒɔəɛɜɪʊʌɝɚ]/g)||[]).length;
const loose=s=>s.replace(/[ɪiəʌː]+/g,'ə');
// a second pronunciation is kept only for words such as record (the stress moves) or live (another vowel)
const differ=(a,b)=>syllables(a)<2?loose(a.replace(/[^aeiouæɑɒɔəɛɜɪʊʌɝɚ]/g,''))!==loose(b.replace(/[^aeiouæɑɒɔəɛɜɪʊʌɝɚ]/g,'')):syllables(a.split('ˈ')[0])!==syllables(b.split('ˈ')[0]);
function british(all){
  const[a,...rest]=all.map(x=>tidy(x)),b=a&&rest.find(x=>differ(a,x));
  return b?[a,b].sort((x,y)=>x.indexOf('ˈ')-y.indexOf('ˈ')):a?[a]:[];
}
function americans(all,wikis,gb){
  // the carnegie list adds casual forms: "wanna"-style lost t's, and per- for pre-
  const kept=all.map(x=>x.trim()).filter((v,_,l)=>!l.some(x=>x!==v&&x.replace(/n([ˈˌ]?)[td]/g,'n$1')===v)&&!(/pɝ/.test(v)&&l.some(x=>/pɹ[iɪə]/.test(x))));
  const list=kept.map(x=>tidy(x,true,/^\/[^ˈ]*ə\/$/.test(x)||all.some(y=>y.trim()===x.replace('ˈ','')))),w=wikis&&loose(tidy(wikis,true)),first=list.find(x=>loose(x)===w)||list[0];
  if(!first)return[];
  const b=gb.length>1&&list.find(x=>differ(first,x));
  if(!b)return[first];
  const pair=[first,b].sort((x,y)=>x.indexOf('ˈ')-y.indexOf('ˈ'));
  return loose(pair[1])===loose(gb[0])?pair.reverse():pair;
}
const show=l=>{const t=l.join(', ');return/^[a-zæɑɒɔəɛɜɪʊʌɝɚðθʃʒŋɡːˈˌ, ]+$/.test(t)?'/'+t+'/':''}; // leaves out the few with rare symbols
const american=w=>[w,w.replace(/is(e[ds]?|ing|ations?)$/,'iz$1'),w.replace('our','or'),w.replace(/^sc(?=ept)/,'sk'),w.replace(/rol$/,'roll')];
function both(w){
  const a=american(w).find(x=>us.has(x)||Object.hasOwn(wiki,x));
  const gb=british(brit.get(w)||ending(w)||[]);
  return[show(gb),show(americans(us.get(a)||(a?[wiki[a]]:[]),wiki[a],gb))];
}
const heads='abcdefghijklmnopqrstuvwxyz'.split('').flatMap(c=>Object.keys(JSON.parse(readFileSync(join(dir,c+'.json')))));
const files={};
for(const w of new Set([...heads,...brit.keys(),...[...us.keys()].filter(ending)].sort())){
  if(!/^[a-z][a-z' -]*$/.test(w))continue;
  let p=both(w);
  const words=w.split(/[ -]/);
  if(words.length>1){ // a phrase with no entry is read word by word
    const each=words.map(both);
    p=[0,1].map(k=>p[k]||(each.every(x=>x[k])?'/'+each.map(x=>x[k].slice(1,-1).split(', ')[0]).join(' ')+'/':''));
  }
  if(p[0]||p[1])(files[w[0]]??={})[w]=p;
}
mkdirSync(out,{recursive:true});
for(const[c,d]of Object.entries(files))writeFileSync(join(out,c+'.json'),'{\n'+Object.entries(d).map(([w,p])=>JSON.stringify(w)+':'+JSON.stringify(p)).join(',\n')+'\n}\n');
