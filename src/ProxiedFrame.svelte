<script lang="ts">
    import { mountFrame } from "./scramMgt.svelte";
    import svelteTilt from 'vanilla-tilt-svelte';
    let { thisTab, active } = $props();
    let text = $state('');
</script>

<!-- svelte-ignore class_directive_deprecated -->
<div class="frame" class:active {@attach (el) => mountFrame(el, thisTab)}>
    {#if thisTab.currentURL.internal}
        <div class="parent">
            <div class="card" use:svelteTilt={{ max: 15, perspective: 1000, scale: 1.03, speed: 400, glare: true, "max-glare": 0.3 }}>
                <h1>aspen</h1>
                <form onsubmit={(e) => { e.preventDefault(); thisTab.go(text); }}>
                    <input bind:value={text} placeholder="search or url" />
                    <button>go</button>
                </form>
            </div>
        </div>
    {/if}
</div>

<style>
    /*hi i cant do css very well
     also idk im  bbeing rushed
     copy and pastedc from claude translated from old aspen-svelte unocss poop
     */
    .frame {
        grid-area: 1 / 1;
        visibility: hidden;
        &.active { visibility: visible; }
    }
    .frame :global(iframe) {
        width: 100%;
        height: 100%;
        border: 0;
        display: block;
    }

    .parent {
        display: grid;
        place-items: center;
        height: 100%;
        background: url('./assets/bg.png') center / cover;
    }

    .card {
        display: grid;
        justify-items: center;
        gap: 1.5rem;
        padding: 2rem 2.5rem;
        background: #293136;
        border: 2px solid #a7c080;
        border-radius: 1rem;
        box-shadow: 0 25px 50px -12px #0004;
    }

    h1 {
        margin: 0;
        font: 700 3rem/1 'Readex Pro', system-ui, sans-serif;
        letter-spacing: -0.025em;
        color: #a7c080;
    }

    form {
        display: flex;
        gap: 0.5rem;
        width: 20rem;
    }

    input, button {
        box-sizing: border-box;
        font: inherit;
        padding: 0.5rem 0.75rem;
        background: #333c43;
        color: #d3c6aa;
        border: 2px solid #9da9a0;
        border-radius: 0.5rem;
    }

    input {
        flex: 1;
        min-width: 0;
        outline: 0;
        &:focus { border-color: #a7c080; }
        &::placeholder { color: #859289; }
    }

    button {
        color: #a7c080;
        border-color: #a7c080;
        cursor: pointer;
        &:hover {
            background: #a7c080;
            color: #333c43;
        }
    }
</style>