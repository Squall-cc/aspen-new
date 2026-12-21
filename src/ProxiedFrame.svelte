<script lang="ts">
    import { onMount } from "svelte";
    import { Tab, getActive } from "./scramMgt";

    let { url } = $props();
    let el: HTMLElement | undefined = $state();
    let thisTab: Tab | undefined;

    onMount(() => {
        thisTab = new Tab(el!);
        thisTab.navigate(url);
    });
</script>

<!-- proxied frame -->
<div bind:this={el}></div>