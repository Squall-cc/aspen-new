<script lang="ts">
    import { mountFrame } from "./scramMgt.svelte";
    let { thisTab, active } = $props()
    let text = $state('');

    function handleEnter(event: any) {
        event.preventDefault();
        thisTab.go(text);
    }
</script>

<!-- svelte-ignore class_directive_deprecated -->
<div class="frame" class:active {@attach (el) => mountFrame(el, thisTab)}>
    {#if thisTab.currentURL.internal}
        <div class="parent">
            <div id="cardo">
                <form onsubmit={handleEnter}>
                    <input type="text" bind:value={text} placeholder="Press Enter..." />
                </form>
            </div>
        </div>

    {/if}
</div>

<style>
    .parent {
        display: grid;
        place-items: center;
        height: 100vh;
    }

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
