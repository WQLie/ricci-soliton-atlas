// Compile a complete self-contained UTF-8 page for GitHub Pages and offline use.
// Run node build.cjs after editing data, styles or computations.
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r\n/g,'\n').trim();
const changes=path.join(__dirname,'_data','atlas');
const snapshot=Object.fromEntries((fs.existsSync(changes)?fs.readdirSync(changes):[]).filter(f=>f.endsWith('.json')).sort().map(f=>[f.slice(0,-5),JSON.parse(read(path.join('_data','atlas',f)))]));
const css=['katex.css','calculator.css','atlas.css'].map(read).join('\n');
const js=['katex.min.js','shrink.js','solitons.js','toric.js','calculator.js','figures.js','properties.js','invariants.js','models.js','census-compact.js','census-open.js','census-real.js','registry.js','steady-add.js','expanding-add.js','steady-more.js','expanding-more.js','census-extra.js','census-wink.js','census-nuts.js','census-discovery.js','census-next.js','census-segre.js','census-filiform.js','census-zhang.js','census-kottler.js','flow-limits.js','curvature.js','polytope.js','fano.js','briefs.js','toric-fibres.js','census-line-extensions.js','ode.js','ode-rotational.js','ode-surfaces.js','ode-kahler.js','ode-exact.js','ode-warped.js','warped-refinement.js','warped-bounds.js','ode-bundles.js','ode-hopf.js','ode-invariant.js','ode-chi.js','ode-extra.js','ode-nuts.js','ode-simple.js','ode-rank.js','ode-global.js','ode-quotient.js','warped-sharp.js','ricci-turns.js','ode-triaxial.js','warped-lab.js','census-resolutions.js','census-grassmann.js','census-iwasawa.js','census-two-step.js','census-closed-g2.js','nil-families.js','nil7.js','census-einstein.js','census-ou.js','editor.js','atlas.js']
  .map(f=>'\n/* '+f+' */\n'+read(f).replace(/<\/script/gi,'<\\/script')).join('\n;\n');
const license=read('KATEX-LICENSE.txt');
const html=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="author" content="Wen-Qi Li">
<title>Atlas of Ricci Solitons</title>
<link rel="icon" href="data:,">
<!-- KaTeX 0.16.22
${license}
-->
<style>
${css}
</style>
</head>
<body>
<header id="nav"></header>
<main id="main"><noscript>Enable JavaScript to view the catalogue. 请开启 JavaScript 以浏览目录。</noscript></main>
<footer id="foot"></footer>
<div id="notice" role="status"></div>
<script>
window.ATLAS_DATA=[];
window.ATLAS_FACTS=[];
window.CENSUS=[];
window.NIL7_ROWS=${JSON.stringify(JSON.parse(read('nil7.json'))).replaceAll('<','\\u003c')};
window.ATLAS_SNAPSHOT=${JSON.stringify(snapshot).replaceAll('<','\\u003c')};
${js}
</script>
</body>
</html>
`;
if(html.includes('\uFFFD')) throw Error('Invalid UTF-8 in site files');
fs.writeFileSync(path.join(__dirname,'index.html'),html,'utf8');
