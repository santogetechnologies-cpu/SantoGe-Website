/**
 * SanToGe brand loader: blooming flower and hand-drawn wordmark.
 * Pure SVG + CSS, rendered on the server so it shows before anything else,
 * and removed by a tiny inline script once the page has loaded.
 */

const CSS = `/* ===== SanToGe loader — pure SVG + CSS, no images, no libraries ===== */
#stg-loader{--bg:#fff;position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:var(--bg);transition:opacity .6s ease,visibility .6s}
#stg-loader.done{opacity:0;visibility:hidden}
#stg-loader svg{width:min(76vw,440px);height:auto;overflow:visible}

/* petals bloom out of the centre, one after another */
.stg-p{animation:stg-bloom 1s cubic-bezier(.34,1.56,.64,1) both}
.stg-p:nth-child(2){animation-delay:.09s}
.stg-p:nth-child(3){animation-delay:.18s}
.stg-p:nth-child(4){animation-delay:.27s}
@keyframes stg-bloom{from{transform:scale(0) rotate(-70deg);opacity:0}to{transform:none;opacity:1}}

/* whole flower unfurls, then spins gracefully while loading */
.stg-tw{animation:stg-twist 1.4s cubic-bezier(.2,.8,.2,1) both}
@keyframes stg-twist{from{transform:rotate(-90deg)}}
.stg-sp{animation:stg-spin 2.4s 2s cubic-bezier(.75,0,.25,1) infinite}
@keyframes stg-spin{50%,100%{transform:rotate(360deg)}}

/* letters are written on like a pen stroke */
.stg-l{stroke-dasharray:1 2;stroke-dashoffset:1.02;animation:stg-draw .75s var(--d) cubic-bezier(.65,0,.35,1) forwards}
@keyframes stg-draw{to{stroke-dashoffset:0}}

/* glossy light sweep across the word */
.stg-sh{animation:stg-shine 2.4s 2.05s ease-in-out infinite both}
@keyframes stg-shine{0%{transform:translateX(230px) skewX(-22deg)}45%,100%{transform:translateX(1420px) skewX(-22deg)}}

@media (prefers-reduced-motion:reduce){#stg-loader *{animation:none!important;stroke-dashoffset:0!important}}
/* the homepage keeps its own scene loader underneath; show only this one */
html.stg-loading #loader .ld{visibility:hidden}`

const MARKUP = `<div id="stg-loader" role="status" aria-label="Loading">
<svg viewBox="0 14 1066 212" aria-hidden="true">
  <defs>
    <path id="stg-pt" d="M-97-96C-60-92-14-80-7-40-4-20-8-5-28-5-55-6-85-30-93-70-94-82-95-90-97-96Z"/>
    <linearGradient id="stg-g1" x2="1" y2="1"><stop offset="0" stop-color="#e3170f"/><stop offset=".5" stop-color="#ff3326"/><stop offset="1" stop-color="#ff8f80"/></linearGradient>
    <linearGradient id="stg-g2" x2="1" y2="1"><stop offset="0" stop-color="#a30303"/><stop offset=".55" stop-color="#d0130b"/><stop offset="1" stop-color="#ff5a4a"/></linearGradient>
    <linearGradient id="stg-tg" gradientUnits="userSpaceOnUse" y1="59" x2="0" y2="198"><stop offset="0" stop-color="#e8170f"/><stop offset=".55" stop-color="#c70b07"/><stop offset="1" stop-color="#990202"/></linearGradient>
    <linearGradient id="stg-sg"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="stg-m" maskUnits="userSpaceOnUse" x="0" y="0" width="1100" height="260"><use href="#stg-w" stroke="#fff"/></mask>
  </defs>

  <!-- flower -->
  <g transform="translate(108.5 120.5)"><g class="stg-sp"><g class="stg-tw">
    <g class="stg-p"><use href="#stg-pt" fill="url(#stg-g1)"/></g>
    <g class="stg-p"><use href="#stg-pt" fill="url(#stg-g1)" transform="scale(-1 1)"/></g>
    <g class="stg-p"><use href="#stg-pt" fill="url(#stg-g2)" transform="scale(-1)"/></g>
    <g class="stg-p"><use href="#stg-pt" fill="url(#stg-g2)" transform="scale(1 -1)"/></g>
  </g></g></g>

  <!-- wordmark -->
  <g stroke="url(#stg-tg)">
    <g id="stg-w" fill="none" stroke-width="23" stroke-linecap="round" stroke-linejoin="round">
      <path class="stg-l" style="--d:.55s" pathLength="1" d="M356 71H303A28.6 28.6 0 0 0 303 128.2H330A28.65 28.65 0 0 1 330 185.5H274"/>
      <path class="stg-l" style="--d:.66s" pathLength="1" d="M467 147.5A36.5 38 0 1 0 394 147.5 36.5 38 0 1 0 467 147.5V185.5H474"/>
      <path class="stg-l" style="--d:.77s" pathLength="1" d="M516 185.5V145A35.5 35.5 0 0 1 587 145V185.5"/>
      <path class="stg-l" style="--d:.88s" pathLength="1" d="M604 71H687"/>
      <path class="stg-l" style="--d:.95s" pathLength="1" d="M644 71V169.5A16 16 0 0 0 660 185.5H667"/>
      <path class="stg-l" style="--d:1.04s" pathLength="1" d="M742 109.5A38.5 38 0 1 0 742 185.5 38.5 38 0 1 0 742 109.5"/>
      <path class="stg-l" style="--d:1.15s" pathLength="1" d="M927 71H875.5A57.25 57.25 0 0 0 875.5 185.5H925V134H889"/>
      <path class="stg-l" style="--d:1.26s" pathLength="1" d="M968.5 148H1041.5A36.5 37.5 0 1 0 1005 185.5H1036"/>
    </g>
  </g>
  <g mask="url(#stg-m)"><rect class="stg-sh" x="-170" y="30" width="170" height="200" fill="url(#stg-sg)"/></g>
</svg>
</div>`

const SCRIPT = `(function(){
  var l=document.getElementById("stg-loader"); if(!l) return;
  var t0=Date.now(), MIN=2300, MAX=7000, loaded=document.readyState==="complete";
  var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!loaded) window.addEventListener("load",function(){loaded=true});
  document.documentElement.classList.add("stg-loading");
  function finish(){ l.classList.add("done"); document.documentElement.classList.remove("stg-loading"); setTimeout(function(){ l.remove() },700) }
  (function check(){
    var el=Date.now()-t0;
    // the homepage prepares its 3D scene behind the loader: wait for it
    var home=document.getElementById("loader");
    if(el>=MAX || (loaded && el>=(rm?300:MIN) && !home)) return finish();
    setTimeout(check,100);
  })();
})();`

export function SiteLoader() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: MARKUP }} />
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  )
}
