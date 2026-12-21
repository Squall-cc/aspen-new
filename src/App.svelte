<script lang="ts">
    import { Tab } from "./scramMgt.svelte";
    import { solid } from './solid.svelte';
    import tabComponent from './solid/Tab';
    import ProxiedFrame from './ProxiedFrame.svelte';

    let tabs: Tab[] = $state([]);
    let active: Tab | undefined = $state();

    function newTab() {
        tabs.push(new Tab());
        active = tabs[tabs.length - 1];
    }
</script>

<div id="TabBar">
    {#each tabs as tab}
        <div onclick={() => active = tab} {@attach solid(tabComponent, () => ({ tab }))}></div>
    {/each}
    <button onclick={newTab}>new tab</button>
</div>

<div class="Content">
    {#each tabs as tab}
        <ProxiedFrame
                url={tab.currentURL.sjURL.toString()}
                thisTab={tab}
                active={tab === active}
        />
    {/each}
</div>