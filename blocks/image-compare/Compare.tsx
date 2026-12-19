import { useEffect, useRef, useState } from "react";

/* ══ Image compare ════════════════════════════════════════
   One picture, two states of it, and a line to drag across.
   Left of the line is the raw shot, right of it the edit. Drag
   slowly and it stays where you leave it; flick it and it
   glides to the edge you threw it at.

   ── TWO PICTURES, ONE FRAME ─────────────────────────────
   The x-ray and the colour photograph are the same scene at the
   same size, so the two halves line up exactly and the line
   reads as seeing through the picture.

   ── THE LINE IS JELLY ───────────────────────────────────
   The knob is exactly where the finger is; the two ends of the
   line are not. They follow it on an under-damped spring, so a
   hard swing leaves them behind and the line bows into a curve,
   then wobbles straight when you stop. The before layer is cut
   along the SAME curve — clip-path: path(), in the block's own
   pixels — so the picture's edge bends with the line rather than
   the line bending over a straight cut.

   ── THE LAYERS DRIFT ────────────────────────────────────
   The back layer moves a few pixels against the line as it
   goes, so the wipe reads as two sheets with depth between them
   rather than a mask sliding over a flat picture. */

const W = 270;
const H = 360;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/* two photographs of one scene, the same size and framing: the
   x-ray is the before, the colour the after */
/* A drawn placeholder: Bencho's photographs are licensed to
   the site and do not travel. Point this at your own. */
const BEFORE = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20800%22%20width%3D%22800%22%20height%3D%22800%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%0A%3Cdefs%3E%3ClinearGradient%20id%3D%22s%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22rgb%28224%2C224%2C226%29%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22rgb%28170%2C170%2C172%29%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%0A%3Crect%20width%3D%22800%22%20height%3D%22800%22%20fill%3D%22url%28%23s%29%22%2F%3E%0A%3Ccircle%20cx%3D%22398%22%20cy%3D%22196%22%20r%3D%2272%22%20fill%3D%22rgb%28246%2C246%2C248%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C424.2%20L100%2C454.8%20L200%2C501.4%20L300%2C482.8%20L400%2C431.4%20L500%2C436.9%20L600%2C489.7%20L700%2C497.7%20L800%2C446.9%20L800%2C800%20Z%22%20fill%3D%22rgb%28165%2C165%2C167%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C583.1%20L100%2C606.5%20L200%2C599.6%20L300%2C569.2%20L400%2C545.6%20L500%2C552.2%20L600%2C582.4%20L700%2C606.3%20L800%2C600.1%20L800%2C800%20Z%22%20fill%3D%22rgb%28113%2C113%2C115%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C693.1%20L100%2C672.7%20L200%2C664.0%20L300%2C673.8%20L400%2C694.5%20L500%2C710.2%20L600%2C708.8%20L700%2C691.5%20L800%2C671.4%20L800%2C800%20Z%22%20fill%3D%22rgb%2887%2C87%2C89%29%22%2F%3E%0A%3C%2Fsvg%3E";
/* A drawn placeholder: Bencho's photographs are licensed to
   the site and do not travel. Point this at your own. */
const AFTER = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20800%22%20width%3D%22800%22%20height%3D%22800%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%0A%3Cdefs%3E%3ClinearGradient%20id%3D%22s%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22rgb%28230%2C230%2C232%29%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22rgb%28175%2C175%2C177%29%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%0A%3Crect%20width%3D%22800%22%20height%3D%22800%22%20fill%3D%22url%28%23s%29%22%2F%3E%0A%3Ccircle%20cx%3D%22221%22%20cy%3D%22253%22%20r%3D%2272%22%20fill%3D%22rgb%28246%2C246%2C248%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C443.4%20L100%2C492.5%20L200%2C498.0%20L300%2C451.6%20L400%2C424.1%20L500%2C457.6%20L600%2C500.9%20L700%2C487.8%20L800%2C438.3%20L800%2C800%20Z%22%20fill%3D%22rgb%28169%2C169%2C171%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C594.4%20L100%2C608.0%20L200%2C595.3%20L300%2C566.7%20L400%2C545.8%20L500%2C549.7%20L600%2C575.2%20L700%2C601.4%20L800%2C606.7%20L800%2C800%20Z%22%20fill%3D%22rgb%28114%2C114%2C116%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C666.2%20L100%2C669.8%20L200%2C694.6%20L300%2C711.7%20L400%2C701.3%20L500%2C675.4%20L600%2C664.2%20L700%2C680.6%20L800%2C705.7%20L800%2C800%20Z%22%20fill%3D%22rgb%2891%2C91%2C93%29%22%2F%3E%0A%3C%2Fsvg%3E";

export function Compare({
  /* show the Before and After tags */
  labels = true,
  corner = 20,
  /* reuse it with anything on the two sides, not only the two
     photographs (2026-11-21, the Blocks page's AI-slop tile): any
     node fills each side, and the frame takes its own size */
  before,
  after,
  w = W,
  h = H,
  tags = ["Before", "After"],
}: {
  labels?: boolean;
  corner?: number;
  before?: React.ReactNode;
  after?: React.ReactNode;
  w?: number;
  h?: number;
  tags?: [string, string];
} = {}) {
  const [p, setP] = useState(0.5);
  const [bend, setBend] = useState(0);
  const cur = useRef(0.5);
  const target = useRef<number | null>(null);
  /* the ends of the line, and how fast they are moving */
  const ends = useRef({ x: 0.5, v: 0 });
  const raf = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ v: number; t: number; last: number } | null>(null);
  const [held, setHeld] = useState(false);

  /* one loop for both motions: the glide toward a target, and
     the ends catching up with the middle. It stops itself once
     everything is still. */
  const loop = () => {
    if (raf.current) return;
    let prev = performance.now();
    const step = (t: number) => {
      const dt = Math.min(0.033, (t - prev) / 1000);
      prev = t;
      if (target.current !== null) {
        cur.current += (target.current - cur.current) * (1 - Math.pow(0.0004, dt));
        if (Math.abs(target.current - cur.current) < 0.0005) { cur.current = target.current; target.current = null; }
      }
      /* the jelly: a spring from the ends to the middle, damped
         firmly enough that it flexes and settles without a wobble */
      const e = ends.current;
      e.v += ((cur.current - e.x) * 620 - e.v * 44) * dt;
      e.x += e.v * dt;
      setP(cur.current);
      setBend(clamp((cur.current - e.x) * w * 0.5, -9, 9));
      const still = target.current === null && Math.abs(cur.current - e.x) < 0.0006 && Math.abs(e.v) < 0.002;
      if (still) { e.x = cur.current; e.v = 0; setBend(0); raf.current = 0; return; }
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  const glide = (to: number) => { target.current = to; loop(); };
  /* under the finger: the knob is drawn this frame, not the next —
     only the ends are left to the loop */
  const place = (v: number) => { target.current = null; cur.current = v; setP(v); loop(); };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const at = (cx: number) => {
    const r = box.current!.getBoundingClientRect();
    return clamp((cx - r.left) / r.width, 0, 1);
  };

  const r = clamp(corner, 0, 28);
  /* the line as a curve: ends at x - bend, and a control point at
     x + bend so the curve passes exactly through the knob */
  const x = p * w;
  const top = x - bend;
  const curve = `M ${top.toFixed(2)} 0 Q ${(x + bend).toFixed(2)} ${h / 2} ${top.toFixed(2)} ${h}`;
  const cut = `path("M 0 0 L ${top.toFixed(2)} 0 Q ${(x + bend).toFixed(2)} ${h / 2} ${top.toFixed(2)} ${h} L 0 ${h} Z")`;

  return (
    <div
      ref={box}
      className="cmp"
      data-held={held || undefined}
      role="slider"
      tabIndex={0}
      aria-label="Image compare"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(p * 100)}
      style={{ width: w, height: h, borderRadius: r, "--p": p } as React.CSSProperties}
      onPointerDown={(e) => {
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* a scripted pointer */ }
        const v = at(e.clientX);
        drag.current = { v: 0, t: performance.now(), last: v };
        setHeld(true);
        glide(v);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        const v = at(e.clientX);
        const now = performance.now();
        d.v = (v - d.last) / Math.max(1, now - d.t);
        d.t = now;
        d.last = v;
        place(v);
      }}
      onPointerUp={(e) => {
        const d = drag.current;
        drag.current = null;
        setHeld(false);
        try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* never captured */ }
        /* a flick carries it to the edge it was thrown at */
        if (d && Math.abs(d.v) > 0.0025) {
          glide(d.v > 0 ? 1 : 0);
        }
      }}
      onPointerCancel={() => { drag.current = null; setHeld(false); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); glide(clamp((target.current ?? cur.current) - 0.1, 0, 1)); }
        if (e.key === "ArrowRight") { e.preventDefault(); glide(clamp((target.current ?? cur.current) + 0.1, 0, 1)); }
      }}
    >
      {/* the edit underneath, drifting a little with the line */}
      {after
        ? <div className="cmp-layer">{after}</div>
        : <img className="cmp-img cmp-after" src={AFTER} alt="" draggable={false} />}
      {/* the raw shot on top, cut off at the line */}
      <div className="cmp-before" style={{ clipPath: cut }}>
        {before
          ? <div className="cmp-layer">{before}</div>
          : <img className="cmp-img" src={BEFORE} alt="" draggable={false} />}
      </div>
      {labels && (
        <>
          {/* on or off, not a fade (2026-11-20): each label goes the moment
              the line reaches it, and comes back once the line has passed */}
          <span className="cmp-tag" data-off={p < 0.3 || undefined}>{tags[0]}</span>
          <span className="cmp-tag cmp-right" data-off={p > 0.7 || undefined}>{tags[1]}</span>
        </>
      )}
      <svg className="cmp-line" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
        <path d={curve} />
      </svg>
      <span className="cmp-grip" style={{ left: x }}>
        <span className="cmp-knob">
          <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true">
            <path d="M5 1 1 5l4 4M11 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
    </div>
  );
}
