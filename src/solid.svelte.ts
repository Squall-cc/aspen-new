import { createSignal } from 'solid-js';
import { render, createComponent } from '@solidjs/web';
import { untrack } from 'svelte';
import type { Attachment } from 'svelte/attachments';

export function solid<P extends Record<string, any>>(
    Component: (props: P) => any,
    props: () => P = () => ({}) as P
): Attachment {
    return (node) => {
        // signal instead of createStore: stores wrap class instances in a proxy, which breaks #private fields ($state in classes)
        const [current, setCurrent] = untrack(() => createSignal<P>(() => ({ ...props() })));
        const reactiveProps = new Proxy({} as P, {
            get: (_, key) => (current() as any)[key],
            has: (_, key) => key in current(),
            ownKeys: () => Reflect.ownKeys(current()),
            getOwnPropertyDescriptor: (_, key) => ({ enumerable: true, configurable: true, value: (current() as any)[key] }),
        });
        const dispose = untrack(() =>
            render(() => createComponent(Component, reactiveProps), node)
        );

        // svelte to solid, update props no remount
        $effect(() => {
            const next = { ...props() };
            setCurrent(() => next);
        });

        return dispose;
    };
}