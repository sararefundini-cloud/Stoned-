// Builds index.html: one self-contained file, three.js bundled in, classic <script> (no modules, no network).
const fs=require('fs'); const {execFileSync}=require('child_process'); const d=__dirname;
const j=f=>JSON.stringify(JSON.parse(fs.readFileSync(f,'utf8'))).replace(/<\//g,'<\\/');
const entry=d+'/src/_entry.js';
fs.writeFileSync(entry,['soft','game1','gfx','people','game2','game3','game4','game5','game6'].map(n=>fs.readFileSync(`${d}/src/${n}.js`,'utf8')).join('\n'));
execFileSync(d+'/node_modules/esbuild/bin/esbuild',[entry,'--bundle','--format=iife','--target=es2019','--minify','--legal-comments=none','--outfile='+d+'/src/_bundle.js'],{stdio:'inherit'});
const js=fs.readFileSync(d+'/src/_bundle.js','utf8').replace(/<\/script/gi,'<\\/script').replace(/<!--/g,'<\\!--');
let html=fs.readFileSync(d+'/src/head.html','utf8').replace('__STONING__',()=>j(d+'/stoning_tab.json')).replace('__EXTRA__',()=>j(d+'/extra_verses.json'));
html+=`<script>\ntry{\n${js}\n}catch(e){ if(window.__stonedFatal) window.__stonedFatal(e); else throw e; }\n</script>\n</body>\n</html>\n`;
fs.writeFileSync(d+'/index.html',html); console.log('built',html.length);
