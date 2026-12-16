/* Shared Leonida map: base layer, place-name labels, legend. Needs Leaflet and labels.js. */
(function(){
const L_=x=>[-(16384-x[1])/32,(x[0]+16384)/32];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ATTR='Map: YANIS v18, CC BY 4.0, <a href="https://github.com/rolux/gtadb.org" target="_blank" rel="noopener">gtadb.org</a>';
const HOME=[L_([-9000,-7800]),L_([3200,9200])];
const CSS=`
.lbl{white-space:nowrap;pointer-events:none;font-family:Archivo,system-ui,sans-serif;color:#1c1030;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 2px #fff;transform:translate(-50%,-50%);line-height:1.1}
.lbl.l0{font:400 17px/1 Anton,Impact,sans-serif;letter-spacing:1px;color:#5b2a7a;opacity:.85}
.lbl.l1{font-weight:800;font-size:14px;color:#2a0f4a}
.lbl.l2{font-weight:700;font-size:12.5px;color:#3c2557}
.lbl.l3{font-size:11.5px;font-weight:600;color:#1c1030}
.lbl.l3::before{content:'';display:inline-block;width:5px;height:5px;border-radius:50%;background:#7a1a63;margin-right:3px;vertical-align:1px}
.gm-ctl{background:#fff;color:#1c1030;border-radius:10px;box-shadow:0 1px 5px rgba(0,0,0,.35);font:14px/1.35 Archivo,system-ui,sans-serif}
.gm-btns{display:flex;flex-direction:column}
.gm-btns button{border:0;background:#fff;min-height:40px;padding:0 12px;font:700 13.5px Archivo,system-ui,sans-serif;cursor:pointer;text-align:left;color:#1c1030;border-radius:10px}
.gm-btns button[aria-pressed=true]{background:#2a0f4a;color:#fff}
.gm-leg{max-width:min(330px,calc(100vw - 80px));max-height:min(60vh,520px);overflow:auto;padding:10px 12px}
.gm-leg h4{margin:8px 0 4px;font:400 15px Anton,Impact,sans-serif;letter-spacing:.5px}
.gm-leg h4:first-child{margin-top:0}
.gm-leg ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:3px 10px}
.gm-leg li{display:flex;align-items:center;gap:6px;font-size:12.5px}
.gm-leg i{flex:none;width:26px;height:12px;border-radius:3px;display:inline-block;background:var(--c);border:1px solid rgba(0,0,0,.18)}
.gm-leg i.ln{height:5px;border:0;box-shadow:0 0 0 1px rgba(0,0,0,.12)}
.gm-leg i.dash{height:4px;background:repeating-linear-gradient(90deg,#fff 0 6px,transparent 6px 10px);box-shadow:0 0 0 1px #889}
.gm-leg p{margin:6px 0 0;font-size:12px;color:#5c4a6e}
`;
let styled=false;
function style(){if(styled)return;styled=true;const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
const LEGEND=`<h4>Roads and rail</h4><ul>
<li><i class="ln" style="--c:#f3efa8"></i>Highway</li><li><i class="ln" style="--c:#fff"></i>Road</li>
<li><i class="ln" style="--c:#e2e4e1"></i>Alley</li><li><i class="ln" style="--c:#c89665"></i>Footpath</li>
<li><i class="ln" style="--c:#ad914f"></i>Dirt road</li><li><i class="ln" style="--c:#872284"></i>Railway</li>
<li><i class="ln" style="--c:#c7399b"></i>Metrorail</li><li><i class="ln" style="--c:#cf78a3"></i>Metromover</li>
<li><i class="ln" style="--c:#c0504d"></i>Not yet confirmed</li><li><i class="dash"></i>County border</li></ul>
<h4>Land</h4><ul>
<li><i style="--c:#d5dad6"></i>Urban</li><li><i style="--c:#eee393"></i>Industrial</li>
<li><i style="--c:#a8cf7e"></i>Park</li><li><i style="--c:#f2e483"></i>Beach, sand</li>
<li><i style="--c:#87ca9e"></i>Wetlands</li><li><i style="--c:repeating-linear-gradient(0deg,#9cc46a 0 2px,#295443 2px 3px)"></i>Farm fields</li>
<li><i style="--c:#9fb3cc"></i>Building you can enter</li><li><i style="--c:#bbb"></i>Other building</li></ul>
<h4>Labels on the base map</h4>
<p>Plain = in-game name; (brackets) = real-world name; "quotes" = community nickname; red fill = guessed. White camera marks show where trailer shots were taken. The dotted names that appear as you zoom in come from the community's list of in-game places.</p>
<p>Base map: YANIS GTA VI Community Map v18, CC BY 4.0, via gtadb.org. A fan reconstruction drawn before launch, so some details may differ from the game.</p>`;
function make(id,o={}){
 style();
 const img=o.img;const maxZ=img?4.5:6;
 const map=L.map(id,{crs:L.CRS.Simple,minZoom:0,maxZoom:maxZ,zoomSnap:.25,zoomDelta:.5,maxBounds:[L_([-11500,-10500]),L_([4800,11500])],maxBoundsViscosity:.8});
 (img?L.imageOverlay(img,[L_([-10240,-9216]),L_([3840,10240])],{attribution:ATTR})
     :L.tileLayer((o.base||'')+'map/tiles/{z}/{z},{y},{x}.jpg',{tileSize:256,minZoom:0,maxZoom:6,maxNativeZoom:5,noWrap:true,attribution:ATTR})).addTo(map);
 map.attributionControl.setPrefix(false);
 map.createPane('mask');map.getPane('mask').style.zIndex=250;
 L.rectangle([L_([3900,-16384]),L_([16384,16384])],{pane:'mask',stroke:false,fillColor:'#2c67a4',fillOpacity:1,interactive:false}).addTo(map);
 map.createPane('labels');const lp=map.getPane('labels');lp.style.zIndex=450;lp.style.pointerEvents='none';
 map.fitBounds(HOME);
 // labels
 const LB=(window.LBL||[]).map(a=>({t:a[0],ll:L.latLng(L_([a[1],a[2]])),l:a[3]}));
 const layer=L.layerGroup().addTo(map);let on=o.labels!==false;
 function draw(){
  layer.clearLayers();if(!on)return;
  const z=map.getZoom(),b=map.getBounds().pad(.05);
  const lv=z<1.25?[0,1]:z<2.5?[1]:z<3.5?[2]:[3];
  const fs={0:17,1:14,2:12.5,3:11.5},boxes=[];let n=0;
  for(const x of LB){
   if(!lv.includes(x.l)||!b.contains(x.ll))continue;
   const p=map.latLngToContainerPoint(x.ll),w=x.t.length*fs[x.l]*.56+(x.l===3?8:0),h=fs[x.l]+4;
   const bx=[p.x-w/2-3,p.y-h/2-2,p.x+w/2+3,p.y+h/2+2];
   if(boxes.some(o=>bx[0]<o[2]&&bx[2]>o[0]&&bx[1]<o[3]&&bx[3]>o[1]))continue;
   boxes.push(bx);if(++n>500)break;
   L.marker(x.ll,{pane:'labels',interactive:false,keyboard:false,icon:L.divIcon({className:'',html:`<div class="lbl l${x.l}">${esc(x.t)}</div>`,iconSize:[0,0]})}).addTo(layer)}
 }
 map.on('zoomend moveend',draw);draw();
 // controls
 const Ctl=L.Control.extend({onAdd(){const d=L.DomUtil.create('div','gm-ctl');L.DomEvent.disableClickPropagation(d);L.DomEvent.disableScrollPropagation(d);
  d.innerHTML=`<div class="gm-btns"><button type="button" data-k="lbl" aria-pressed="${on}">Place names</button><button type="button" data-k="leg" aria-pressed="false">Legend</button><button type="button" data-k="home">Whole map</button></div><div class="gm-leg" hidden>${LEGEND}</div>`;
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
   if(k==='lbl'){on=!on;b.setAttribute('aria-pressed',on);draw()}
   else if(k==='leg'){const g=d.querySelector('.gm-leg');g.hidden=!g.hidden;b.setAttribute('aria-pressed',!g.hidden)}
   else map.flyToBounds(HOME,{duration:.5})});
  return d}});
 new Ctl({position:'topright'}).addTo(map);
 map.gm={HOME,L_,esc};window.__gm=map;
 return map;
}
window.GMap={make,L_,HOME,esc};
})();
