const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),b64=f=>fs.readFileSync(f).toString('base64')
let html=read('Opening.html').split('for(let b of document')[0].replace('<meta charset=utf-8>','<meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1">').replace('<h2>','<h2 tabindex="-1" id="prompt">').replace('<div id="why" hidden>','<div id="why" hidden>').replace('<article aria-live','<article id="explain" aria-live').replace('<g data-tip="dd">','<g data-tip="dd"><rect id="hullTarget" x="22" y="201" width="46" height="18" fill="transparent"/>').replace('<svg ','<div class="viewport"><div id="map"><i id="focusmark" style="display:none;position:absolute;z-index:2;pointer-events:none;outline:3px solid #143a5b"></i><canvas width="2304" height="1504"></canvas><svg ').replace('</svg>','</svg></div></div><div class="smalltools"><button id="zoom" aria-pressed="false">Enlarge map</button><select id="inspect" aria-label="Inspect map object"><option value="">Inspect a marker</option></select></div>').replace('<aside>','<aside><div id="question">').replace('<article',`<button id="confirm" disabled>Confirm</button> <button id="reveal" hidden>Show explanation</button></div>
<div id="why" hidden><b>Route A arrives first.</b><p>At 60 diagram units per second, A covers 258.6 units in 4.31 s. B covers 595.6 in 9.93 s. Neither route establishes safety or support.</p></div>
<div id="controls" hidden><select aria-label="Route" id="route"><option value="A">Route A</option><option value="B">Route B</option></select> <button id="play">Play</button> <select id="speed" aria-label="Playback speed"><option value="1">1×</option><option value="2">2×</option></select><div><input type="range" id="time" min="0" value="0" aria-label="Lesson timeline"> <span id="clock"></span></div><button id="back">Previous frame</button> <button id="forward">Next frame</button></div>
<button id="retry">Retry</button> <button id="unpin" hidden>Unpin</button><div id="note" role="status"></div><article`).replace('Opening preview &nbsp; · &nbsp; Prediction only','Slide 6 trial &nbsp; · &nbsp; Illustrative time').replace('</style>',`
[hidden]{display:none!important}#map{position:relative}canvas{position:absolute;width:100%;height:100%;border:1px solid #90adb8;visibility:hidden}.ready canvas{visibility:visible}.ready svg{opacity:0}button,select{font:600 1.08vw Segoe UI;padding:.5vw .7vw}#confirm,#retry,#reveal{margin-top:.5vw}#time{width:75%;margin:1vw 0}article{min-height:7vw;margin-top:.75vw;padding-top:.6vw}aside p{margin:.45vw 0 .75vw}#note{color:#78411a;font-size:1vw}#why p{font-size:1.1vw}svg .route{stroke-width:7}#map:not(.ready) svg .route{stroke-width:3.2}
#printKey,.smalltools{display:none}
:focus-visible{outline:3px solid #075f96;outline-offset:3px}
main>*{min-width:0}.choices{flex-wrap:wrap}
@media screen and (max-width:1500px){
body,aside p,#why p,article p,details,#note{font-size:max(17px,1.2vw)}
button,select{font-size:16px;padding:8px;min-height:44px;border-radius:6px;margin:3px 0}
.eyebrow,header,footer,.key{font-size:14px}h2{font-size:24px}h1{font-size:32px}
.key,header,footer{gap:10px;flex-wrap:wrap}.key i{width:26px;border-top-width:3px!important}
.viewport{overflow:auto}.smalltools{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.viewport.large #map{min-width:960px}.key{padding:10px 0}
article{padding:12px 0;min-height:110px}aside p{margin:8px 0 14px}
#time{height:36px;vertical-align:middle}
}
@media screen and (max-width:1100px){
.inspecting aside{display:flex;flex-direction:column}.inspecting article{order:-2}.inspecting #unpin{order:-1;align-self:flex-start;margin-bottom:12px}
main{display:block}header,footer{font-size:12px;padding:12px 0}h1{font-size:clamp(25px,4vw,32px);margin:14px 0}
body{padding:0 4vw 18px}.choices{gap:6px}.key{display:grid;grid-template-columns:auto auto}.key span{gap:6px}
#map{touch-action:pan-x pan-y pinch-zoom}summary{padding:10px 0}aside{padding-top:10px}
}
@media print{
@page{size:landscape;margin:10mm}
body{padding:0}canvas,#controls,#note,#why,article,details,button,select,input,#focusmark,[data-tip=motion],.smalltools,.choices,footer{display:none!important}
#map.ready svg{opacity:1}#map.ready svg .route{stroke-width:3.2}#map [data-tip=dd]{transform:none}#map [data-tip=dd] text{display:none}.printedDD{display:block!important}
#question,#printKey{display:block!important}#printKey{font-size:1.22vw}#printKey p{margin:1vw 0}#map{min-width:0}main{grid-template-columns:58vw 1fr}.key{font-size:1.16vw}
svg .object{filter:none!important}
}
</style>`)
html=html.replace('</svg>','<text class="printedDD" x="45" y="181" text-anchor="middle" style="display:none">DD</text></svg>').replace('</aside>','<div id="printKey"><p>Choose Route A, Route B or insufficient evidence.</p><b>Alternative — Route B</b><p>Follow the dashed path around the lower island. The white marker identifies the bend.</p><b>Map key</b><p>The green DD starts inside the dotted ring. Arrows indicate direction. Both paths end at the left rim.</p><hr><b>Answer · Check after deciding</b><p>Route A arrives first. At 60 diagram units per second, A takes 4.31 s and B takes 9.93 s. The map cannot establish safety or support.</p></div></aside>')
fs.writeFileSync('Slide-06.html',html+read('player.js').replace('FRAMES',read('frames.json')).replace('GIFDATA',b64('routes.gif')).replace('CLEAN',b64('clean.png'))+'</script>')
