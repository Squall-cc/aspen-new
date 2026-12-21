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

        // svelte to solid, update props no remount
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