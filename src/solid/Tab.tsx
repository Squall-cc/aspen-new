import type {Tab} from "../scramMgt";

export default function LeTab(props: { tab: Tab }) {
    return <div class="TabTab">{props.tab.currentURL.sjURL.href}</div>
}