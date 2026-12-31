<script lang="ts">
    import { Tab } from './scramMgt.svelte';
    import TabBar from './TabBar.svelte';
    import ProxiedFrame from './ProxiedFrame.svelte';

    let tabs: Tab[] = $state([]);
    let active: Tab | undefined = $state();

    function newTab() {
        const tab = new Tab();
        tabs.push(tab);
        active = tab;
    }

    function closeTab(tab: Tab) {
        const i = tabs.indexOf(tab);
        tabs.splice(i, 1);
        if (active === tab) active = tabs[i] ?? tabs[i - 1];
    }
</script>

<TabBar {tabs} {active} onselect={(tab: Tab | undefined) => active = tab} onx={closeTab} onnew={newTab} />

<div class="Content">
    {#each tabs as tab (tab)}
        <ProxiedFrame thisTab={tab} active={tab === active} />
    {:else}
        <div class="empty"></div>
    {/each}
</div>

<style>
    .empty {
        width: 100%;
        height: 100%;
        background: url('./assets/bg.png') center / cover;
    }
</style>