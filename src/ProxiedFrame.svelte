<script lang="ts">
    import { mountFrame } from "./scramMgt.svelte";
    let { thisTab, active } = $props()
</script>

<div class="frame" class:active {@attach (el) => mountFrame(el, thisTab)}>
    {#if thisTab.currentURL.internal}
        <p>hi this is le homepage</p>
    {/if}
</div>

<style>
    .frame {
        grid-area: 1 / 1; visibility: hidden;
    }
    .frame.active {
        visibility: visible;
    }
    .frame :global(iframe) {
        width: 100%; height: 100%; border: 0; display: block;
    }
</style>
