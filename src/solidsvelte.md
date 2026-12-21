# Using Solid components in Svelte (aspen-new)

One generic attachment mounts any Solid component. You don't write a wrapper per component.

Needs Svelte 5.29+, Vite 8+ and Solid 2.0 (pre-release). This setup hasn't been run in this repo yet.

## Layout

```
src/
  solid.svelte.ts   # the bridge
  solid/            # all Solid .tsx files (matches `include` in vite.config.js)
  App.svelte
```

## One-time setup

```sh
pnpm add solid-js@next @solidjs/web@next
pnpm add -D @solidjs/vite-plugin@next
```

In `tsconfig.app.json`, under `compilerOptions`:

```json
"jsx": "preserve"
```

and add `.tsx` to `include`:

```json
"include": ["src/**/*.ts", "src/**/*.tsx", "src/**/*.js", "src/**/*.svelte"]
```

`vite.config.js`:

```js
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import solid from '@solidjs/vite-plugin';

export default defineConfig({
    plugins: [svelte(), solid({ include: ['src/solid/**/*'] })],
});
```

`src/solid.svelte.ts`:

```ts
import { createStore } from 'solid-js';
import { render, createComponent } from '@solidjs/web';
import { untrack } from 'svelte';
import type { Attachment } from 'svelte/attachments';

export function solid<P extends Record<string, any>>(
    Component: (props: P) => any,
    props: () => P = () => ({}) as P
): Attachment {
    return (node) => {
        const [store, setStore] = untrack(() => createStore<Record<string, any>>({ ...props() }));
        const dispose = untrack(() =>
            render(() => createComponent(Component, store as P), node)
        );

        $effect(() => {
            const next = { ...props() };
            setStore((draft) => {
                for (const key in draft) if (!(key in next)) delete draft[key];
                Object.assign(draft, next);
            });
        });

        return dispose;
    };
}
```

## Add a component

`src/solid/Counter.tsx`:

```tsx
/** @jsxImportSource @solidjs/web */

export default function Counter(props: { count: number; onIncrement: () => void }) {
    return <button onClick={() => props.onIncrement()}>Count: {props.count}</button>;
}
```

In a `.svelte` file in `src/`:

```svelte
<script lang="ts">
  import { solid } from './solid.svelte';
  import Counter from './solid/Counter';

  let count = $state(0);
</script>

<div {@attach solid(Counter, () => ({ count, onIncrement: () => count++ }))}></div>
```

## Reactivity rules

- **Svelte to Solid:** read the values inside the `() => ({ ... })` function.
- **Solid to Svelte:** pass a callback.
- **Don't destructure props** in Solid. `const { count } = props` won't update.
- **Replace arrays and objects** instead of mutating them:

```ts
let items = $state.raw<string[]>([]);
items = [...items, 'new']; // updates
items.push('new');         // does not update
```

## Limits

- Svelte context and snippets don't pass into Solid.
- Components render in the browser only.