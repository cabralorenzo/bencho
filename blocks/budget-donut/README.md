# Budget donut

A month's budget as a ring of soft slices. Tap one and it comes forward while the others step back, and the figure in the middle rolls to what it costs; switch from 3D to Flat and the whole ring sinks, turns once and stands up.

**[Try it live on bencho.dev →](https://bencho.dev/blocks/budget-donut)** · Press

## Use it

With the shadcn CLI, in one line (the packages and colours come with it):

```bash
npx shadcn@latest add https://bencho.dev/r/budget-donut.json
```

Or by hand: copy `BudgetDonut.tsx` and `BudgetDonut.css` into your project, and add [`tokens.css`](../../tokens.css) once if you have not already.

```bash
npm install framer-motion
```

```tsx
import { BudgetDonut } from "./BudgetDonut";
import "./BudgetDonut.css";

export default function Demo() {
  return <BudgetDonut />;
}
```

## Props

Every prop is optional and defaults to what the block ships with on bencho.dev.

| Prop | Knob | Default | Range | What it does |
| --- | --- | --- | --- | --- |
| `tone` | Colour | `"Colour"` | `"Colour"`, `"Mono"` | each category in its own colour, or steps of the card's ink |
| `depth` | Depth | `24` | 10–34 px | how tall the ring stands, in 3D |
| `hole` | Hole | `68` | 64–74 % | the hole as a share of the ring |

## Tokens it reads

`--c` `--card` `--fill-on` `--fill-slab` `--font-ui` `--ink` — all defined in [`tokens.css`](../../tokens.css). Map them to your own theme if you have one.

---

MIT licensed. Part of [Bencho](https://bencho.dev).
