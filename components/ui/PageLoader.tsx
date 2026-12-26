/**
 * PageLoader — CHG-2026-12-21-02.
 * Branded first-visit loader: the six strokes of the Alffy "A" mark draw in one by one,
 * a blue sweep runs under the wordmark, then the whole layer fades away.
 *
 * Rules that keep it from hurting SEO or speed:
 *  • Server-rendered, CSS-only animation, no JS bundle. Page content is in the HTML underneath.
 *  • Shown once per browser session (a <head> script adds `loader-skip` on later page loads).
 *  • Leaves after the window `load` event and, on pages with a 3D hero, once the scene is
 *    drawn, so both appear together (CHG-2026-12-26-01). Minimum 0.7 s, maximum 1.6 s; a CSS fallback
 *    fades it at 2.4 s even if scripts fail; hidden entirely without JavaScript.
 *  • Reduced-motion visitors get a still mark and a short fade.
 */
const BARS = [
  // The six strokes of public/icon.svg (512 box); `o` is the side each one grows from
  { d: 'M142 28 L182 28 L64 392 L24 392 Z', o: 'bottom' },
  { d: 'M142 28 L182 28 L182 392 L142 392 Z', o: 'bottom' },
  { d: 'M236 28 L276 28 L276 392 L236 392 Z', o: 'bottom' },
  { d: 'M330 28 L370 28 L370 392 L330 392 Z', o: 'bottom' },
  { d: 'M330 28 L370 28 L488 392 L448 392 Z', o: 'bottom' },
  { d: 'M56 211 L456 211 L456 251 L56 251 Z', o: 'left' },
]

const HIDE = `(function(){var h=document.documentElement;if(h.classList.contains('loader-skip'))return;var t0=Date.now(),d=0;function go(){if(d)return;d=1;setTimeout(function(){h.classList.add('loader-done')},Math.max(0,700-(Date.now()-t0)))}function ready(){if(document.querySelector('[data-hero3d]')&&window.__hero3d!=='done')addEventListener('hero3d',go);else go()}if(document.readyState==='complete')ready();else addEventListener('load',ready);setTimeout(go,1600)})();`

/** Runs in <head>: skip the loader after the first page of a visit. */
export const LOADER_HEAD_SCRIPT = `try{if(sessionStorage.getItem('alffy-loaded'))document.documentElement.classList.add('loader-skip');else sessionStorage.setItem('alffy-loaded','1')}catch(e){}`

export default function PageLoader() {
  return (
    <>
      <div className="page-loader" aria-hidden="true">
        <div className="page-loader__inner">
          <svg className="page-loader__mark" viewBox="0 0 512 420" width="88" height="72" focusable="false">
            {BARS.map((b, i) => (
              <path key={i} d={b.d} className={`page-loader__bar page-loader__bar--${b.o}`} style={{ animationDelay: `${0.08 + i * 0.09}s` }} />
            ))}
          </svg>
          <p className="page-loader__word">ALFFY</p>
          <span className="page-loader__sweep" />
          <p className="page-loader__tag">Your Digital Agency in Kampala</p>
        </div>
      </div>
      <noscript><style>{'.page-loader{display:none!important}'}</style></noscript>
      <script dangerouslySetInnerHTML={{ __html: HIDE }} />
    </>
  )
}
