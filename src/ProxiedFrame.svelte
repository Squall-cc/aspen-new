<script lang="ts">
    import { onMount } from "svelte";
    import { ulid } from "ulid";
    import { ScramURL } from "./scramMgt.svelte";

    let { url, thisTab, active } = $props();   // active is now a prop

    onMount(() => {
        thisTab.navigate(new ScramURL(new URL(url)));
    });
</script>

<div class="frame" class:active>
    {#if url === "aspen://home" }
        <p>hi this is le homepage</p>
    {/if}
    <iframe src={url} title={ulid() //im unblocking it rn
     }>

    </iframe>
</div>

<style>
    .frame { grid-area: 1 / 1; visibility: hidden; }
    .frame.active { visibility: visible; }
    iframe { width: 100%; height: 100%; border: 0; display: block; }
</style>