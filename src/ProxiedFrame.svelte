<script lang="ts">
    import { mountFrame } from "./scramMgt.svelte";
    let { thisTab, active } = $props()
    let text = $state('');

    function handleEnter(event: any) {
        event.preventDefault();
        thisTab.navigate(text);
    }
</script>

<!-- svelte-ignore class_directive_deprecated -->
<div class="frame" class:active {@attach (el) => mountFrame(el, thisTab)}>
    {#if thisTab.currentURL.internal}
        <p>hi this is le homepage</p>


        <form onsubmit={handleEnter}>
            <input type="text" bind:value={text} placeholder="Press Enter..." />
        </form>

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
