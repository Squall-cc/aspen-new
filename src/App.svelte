<script lang="ts">
    import {ScramURL, Tab} from "./scramMgt";

    import { solid } from './solid.svelte';
    import tabComponent from './solid/Tab';

    let tabs: Tab[] = $state([]);
    let active = $state(tabs[0]);

</script>

<div style="display: flex; flex-direction: row;" id="TabBar">
    {#each tabs as tab}
        <div {@attach solid(tabComponent, () => ({ tab }))}></div>
    {/each}
    <button onclick={
() => {
    tabs.push(new Tab());
}
}>new tab
    </button>
</div>
<div id="Content">

<h1>flexbox test 1</h1>
<h1>flexbox test 2</h1>
</div>
