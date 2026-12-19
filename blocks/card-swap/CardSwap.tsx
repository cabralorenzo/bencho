import { useEffect, useRef, useState } from "react";

/* A drawn placeholder: Bencho's photographs are licensed to
   the site and do not travel. Point this at your own. */
const PICTURE_MOUNT = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20800%22%20width%3D%22800%22%20height%3D%22800%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%0A%3Cdefs%3E%3ClinearGradient%20id%3D%22s%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22rgb%28224%2C224%2C226%29%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22rgb%28170%2C170%2C172%29%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%0A%3Crect%20width%3D%22800%22%20height%3D%22800%22%20fill%3D%22url%28%23s%29%22%2F%3E%0A%3Ccircle%20cx%3D%22398%22%20cy%3D%22196%22%20r%3D%2272%22%20fill%3D%22rgb%28246%2C246%2C248%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C424.2%20L100%2C454.8%20L200%2C501.4%20L300%2C482.8%20L400%2C431.4%20L500%2C436.9%20L600%2C489.7%20L700%2C497.7%20L800%2C446.9%20L800%2C800%20Z%22%20fill%3D%22rgb%28165%2C165%2C167%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C583.1%20L100%2C606.5%20L200%2C599.6%20L300%2C569.2%20L400%2C545.6%20L500%2C552.2%20L600%2C582.4%20L700%2C606.3%20L800%2C600.1%20L800%2C800%20Z%22%20fill%3D%22rgb%28113%2C113%2C115%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C693.1%20L100%2C672.7%20L200%2C664.0%20L300%2C673.8%20L400%2C694.5%20L500%2C710.2%20L600%2C708.8%20L700%2C691.5%20L800%2C671.4%20L800%2C800%20Z%22%20fill%3D%22rgb%2887%2C87%2C89%29%22%2F%3E%0A%3C%2Fsvg%3E";
const PICTURE_FLOWER = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20800%22%20width%3D%22800%22%20height%3D%22800%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%0A%3Cdefs%3E%3ClinearGradient%20id%3D%22s%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22rgb%28230%2C230%2C232%29%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22rgb%28175%2C175%2C177%29%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%0A%3Crect%20width%3D%22800%22%20height%3D%22800%22%20fill%3D%22url%28%23s%29%22%2F%3E%0A%3Ccircle%20cx%3D%22221%22%20cy%3D%22253%22%20r%3D%2272%22%20fill%3D%22rgb%28246%2C246%2C248%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C443.4%20L100%2C492.5%20L200%2C498.0%20L300%2C451.6%20L400%2C424.1%20L500%2C457.6%20L600%2C500.9%20L700%2C487.8%20L800%2C438.3%20L800%2C800%20Z%22%20fill%3D%22rgb%28169%2C169%2C171%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C594.4%20L100%2C608.0%20L200%2C595.3%20L300%2C566.7%20L400%2C545.8%20L500%2C549.7%20L600%2C575.2%20L700%2C601.4%20L800%2C606.7%20L800%2C800%20Z%22%20fill%3D%22rgb%28114%2C114%2C116%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C666.2%20L100%2C669.8%20L200%2C694.6%20L300%2C711.7%20L400%2C701.3%20L500%2C675.4%20L600%2C664.2%20L700%2C680.6%20L800%2C705.7%20L800%2C800%20Z%22%20fill%3D%22rgb%2891%2C91%2C93%29%22%2F%3E%0A%3C%2Fsvg%3E";
const PICTURE_SCRATCH_MOUNTAIN = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20800%22%20width%3D%22800%22%20height%3D%22800%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%0A%3Cdefs%3E%3ClinearGradient%20id%3D%22s%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22rgb%28236%2C236%2C238%29%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22rgb%28172%2C172%2C174%29%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%0A%3Crect%20width%3D%22800%22%20height%3D%22800%22%20fill%3D%22url%28%23s%29%22%2F%3E%0A%3Ccircle%20cx%3D%22535%22%20cy%3D%22265%22%20r%3D%2272%22%20fill%3D%22rgb%28246%2C246%2C248%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C502.8%20L100%2C473.3%20L200%2C433.9%20L300%2C426.7%20L400%2C459.5%20L500%2C497.1%20L600%2C499.3%20L700%2C463.6%20L800%2C428.4%20L800%2C800%20Z%22%20fill%3D%22rgb%28156%2C156%2C158%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C603.9%20L100%2C573.3%20L200%2C545.8%20L300%2C553.8%20L400%2C587.9%20L500%2C608.0%20L600%2C590.4%20L700%2C555.9%20L800%2C545.0%20L800%2C800%20Z%22%20fill%3D%22rgb%28119%2C119%2C121%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C710.4%20L100%2C691.0%20L200%2C668.5%20L300%2C666.5%20L400%2C687.2%20L500%2C708.8%20L600%2C708.4%20L700%2C686.6%20L800%2C666.2%20L800%2C800%20Z%22%20fill%3D%22rgb%2884%2C84%2C86%29%22%2F%3E%0A%3C%2Fsvg%3E";
const PICTURE_BUTTERFLY = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20800%22%20width%3D%22800%22%20height%3D%22800%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%0A%3Cdefs%3E%3ClinearGradient%20id%3D%22s%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22rgb%28233%2C233%2C235%29%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22rgb%28189%2C189%2C191%29%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%0A%3Crect%20width%3D%22800%22%20height%3D%22800%22%20fill%3D%22url%28%23s%29%22%2F%3E%0A%3Ccircle%20cx%3D%22590%22%20cy%3D%22191%22%20r%3D%2272%22%20fill%3D%22rgb%28246%2C246%2C248%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C469.3%20L100%2C499.6%20L200%2C499.3%20L300%2C468.7%20L400%2C434.1%20L500%2C425.1%20L600%2C449.5%20L700%2C486.3%20L800%2C504.0%20L800%2C800%20Z%22%20fill%3D%22rgb%28150%2C150%2C152%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C555.1%20L100%2C544.6%20L200%2C565.9%20L300%2C597.4%20L400%2C607.3%20L500%2C585.5%20L600%2C554.1%20L700%2C544.9%20L800%2C567.1%20L800%2C800%20Z%22%20fill%3D%22rgb%28125%2C125%2C127%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C709.9%20L100%2C705.2%20L200%2C678.6%20L300%2C664.0%20L400%2C680.0%20L500%2C706.1%20L600%2C709.2%20L700%2C685.3%20L800%2C664.8%20L800%2C800%20Z%22%20fill%3D%22rgb%2881%2C81%2C83%29%22%2F%3E%0A%3C%2Fsvg%3E";

/* ══ Card swap ════════════════════════════════════════════
   A stack of photo cards in depth, each a step further back and up
   to the right, slanted. Press the front card, or drag and fling it,
   and it goes straight to the back while the rest step forward.
   With Auto on it also does that by itself every few seconds,
   pausing while a pointer is on the stack.

   ── A CARD IS ITS SLOT ──────────────────────────────────
   The order is the only state: which card is in front, which is
   behind it. A slot is a fixed transform, so moving a card is
   changing its slot and letting the transition carry it — the card
   sent back takes the back slot's paint order AT ONCE and travels
   there behind the others. That needs the paint order to be the
   z-index and not the depth, so the stage is flat (no preserve-3d)
   and the perspective sits on the stage itself, aimed at the
   block's middle as it was when it sat on .csw. */

const W = 360;
const H = 350;
const CW = 196;
const CH = 246;
const STEP_X = 34;
const STEP_Y = 26;
const STEP_Z = 70;

type Card = { id: string; title: string; src: string };
const CARDS: Card[] = [
  { id: "mount", title: "Mountain", src: PICTURE_MOUNT },
  { id: "bloom", title: "Bloom", src: PICTURE_FLOWER },
  /* the Desktop "mountain", shared with the scratch card */
  { id: "peak", title: "Peak", src: PICTURE_SCRATCH_MOUNTAIN },
  { id: "wings", title: "Wings", src: PICTURE_BUTTERFLY },
];

const slot = (k: number) =>
  `translate3d(${k * STEP_X}px, ${-k * STEP_Y}px, ${-k * STEP_Z}px) skewY(6deg)`;

export function CardSwap({
  /* off by default: a stack that reshuffles itself on a timer is a
     thing that keeps moving while you are reading the page */
  auto = false,
  /* seconds between swaps, when it is on */
  every = 4,
}: {
  auto?: boolean;
  every?: number;
} = {}) {
  const [order, setOrder] = useState(CARDS.map((c) => c.id));
  const els = useRef<Record<string, HTMLDivElement | null>>({});
  const st = useRef({ hover: false, drag: null as null | { id: string; real: boolean; pid: number; x: number; y: number; dx: number; dy: number; t: number } });

  /* send the front card to the back: it takes the back slot now, from
     wherever it is — the front slot, or where a drag left it */
  /* every card goes back to its slot: no drag survives a swap, so a
     card can never be left holding where a hand once put it */
  const settle = () => {
    for (const el of Object.values(els.current)) if (el) { el.style.transition = ""; el.style.transform = ""; }
  };

  const swap = () => {
    settle();
    setOrder((o) => [...o.slice(1), o[0]]);
  };

  /* ── the drag ────────────────────────────────────────────
     Only the card that was grabbed moves, and the window hears the
     gesture, so it cannot be lost off the edge of the block or picked
     up by a card the pointer passes over. A real press takes over from
     a scripted one. Past a little way the card is on a rubber band, so
     a long drag cannot carry it out of the block. */
  const unhook = useRef(() => {});
  useEffect(() => () => unhook.current(), []);
  const grab = (e: React.PointerEvent<HTMLDivElement>, id: string, front: boolean) => {
    const s = st.current;
    if (s.drag && e.nativeEvent.isTrusted && !s.drag.real) { unhook.current(); s.drag = null; settle(); }
    if (!front || s.drag || e.button !== 0) return;
    const el = e.currentTarget;
    s.drag = { id, real: e.nativeEvent.isTrusted, pid: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, t: performance.now() };
    el.style.transition = "none";
    const rub = (d: number) => 160 * Math.tanh(d / 160);
    const mine = (ev: PointerEvent) => !!s.drag && ev.pointerId === s.drag.pid && ev.isTrusted === s.drag.real;
    const mv = (ev: PointerEvent) => {
      if (!mine(ev) || !s.drag) return;
      const d = s.drag;
      d.dx = ev.clientX - d.x;
      d.dy = ev.clientY - d.y;
      const x = rub(d.dx), y = rub(d.dy);
      el.style.transform = `${slot(0)} translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(x * 0.05).toFixed(2)}deg)`;
    };
    const up = (ev: PointerEvent) => {
      if (!mine(ev) || !s.drag) return;
      const d = s.drag;
      s.drag = null;
      unhook.current();
      const far = Math.hypot(d.dx, d.dy);
      const quick = far / Math.max(1, performance.now() - d.t) > 0.6;
      /* a press, or a drag far or quick enough: to the back */
      if (ev.type !== "pointercancel" && (far < 6 || far > 70 || (quick && far > 24))) { swap(); return; }
      /* not far enough: it springs back into the front slot */
      settle();
    };
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    unhook.current = () => {
      window.removeEventListener("pointermove", mv);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      unhook.current = () => {};
    };
  };

  /* the timer: one swap every few seconds, unless a hand is on it */
  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      if (!st.current.hover && !st.current.drag && !document.hidden) swap();
    }, Math.max(1.5, every) * 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, every, order]);

  return (
    <div
      className="csw"
      style={{ width: W, height: H }}
      onPointerEnter={() => { st.current.hover = true; }}
      onPointerLeave={() => { st.current.hover = false; }}
    >
      <div className="csw-stage" style={{ width: CW, height: CH }}>
        {CARDS.map((c) => {
          const k = order.indexOf(c.id);
          const front = k === 0;
          return (
            <div
              key={c.id}
              ref={(el) => { els.current[c.id] = el; }}
              className="csw-card"
              data-front={front || undefined}
              /* the slot is a variable the stylesheet turns into the
                 transform; the drag writes the transform itself, which
                 wins until it is cleared */
              style={{
                zIndex: CARDS.length - k,
                ["--t" as string]: slot(k),
              }}
              onPointerDown={(e) => grab(e, c.id, front)}
            >
              <img className="csw-photo" src={c.src} alt="" draggable={false} />
              <div className="csw-tag">{c.title}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
