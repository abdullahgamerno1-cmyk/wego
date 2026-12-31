const fs=require('fs');const L=fs.readFileSync(__dirname+'/../../worker.js','utf8').split('\n');
const g=n=>{const l=L.find(x=>x.startsWith('const '+n+' = ')||x.startsWith('const '+n+'='));return Function('return '+l.replace(/^const \w+ ?= ?/,'').replace(/;\s*$/,''))()};
module.exports={L,GD:g('GD'),LG:g('GDLG'),CAT:g('GDCAT'),CREST:g('CREST'),FL:g('GDFL'),XR:g('XR')};
