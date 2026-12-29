import type {Tab} from "../scramMgt.svelte";

export default function LeTab(props: { tab: Tab; href: string }) {
    return <div class="TabTab">{props.href}</div>
}