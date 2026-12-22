import type {Tab} from "../scramMgt.svelte";

export default function LeTab(props: { tab: Tab }) {
    return <div class="TabTab">{props.tab.currentURL.sjURL.href}</div>
}