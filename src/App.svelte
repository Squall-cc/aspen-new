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
    <div class="tabs">
        {#each tabs as tab}
            <div onclick={() => active = tab} {@attach solid(tabComponent, () => ({ tab, href: tab.currentURL.sjURL.href }))}></div>
        {/each}
    </div>
    <button onclick={newTab}>new tab</button>
</div>

<div class="Content">
    {#each tabs as tab}
        <ProxiedFrame
                thisTab={tab}
                active={tab === active}
        />
    {/each}
</div>