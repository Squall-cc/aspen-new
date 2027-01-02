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
    {#each tabs as tab, i (tab)}
        <ProxiedFrame
                thisTab={tab}
                active={tab === active}
                /*
                    hi
                    idk what this it
                    claude fixed my sliding animation
                    clankers explanation:



                    It works out where each tab's frame should sit compared with the open one.

tabs.indexOf(active!) is the position of the open tab in the list.
i - ... is how far this tab is from it. i comes from {#each tabs as tab, i (tab)}.
Math.sign(...) squashes that to just -1, 0 or 1.
! is TypeScript for "trust me, active isn't undefined". It does nothing when the code runs.

With 4 tabs and the third one open:

tab	i - 2	offset	where its frame is
0	-2	-1	one screen above
1	-1	-1	one screen above
2	0	0	on screen
3	1	1	one screen below

The CSS then multiplies it by 100%: translateY(calc(var(--offset) * 100%)). When you switch tabs, the offsets change and the transition animates the movement.

Without Math.sign, tab 0 would sit two screens away, and jumping to it would travel twice as far with a gap in between.

cool ig
im not reading allat
                */
                offset={Math.sign(i - tabs.indexOf(active!))}
        />
    {:else}
        <div class="empty"></div>
    {/each}
</div>

<style>
    .empty {
        width: 100%;
        height: 100%;
        background: var(--bg-image) center / cover;
    }
</style>