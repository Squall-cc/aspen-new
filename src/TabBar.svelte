<script lang="ts">
    import X from '@lucide/svelte/icons/x';
    import Plus from '@lucide/svelte/icons/plus';
    import House from '@lucide/svelte/icons/house';

    let { tabs, active, onselect, onx, onnew } = $props();
    // i should add el ts-eventbus
    // cuz thats cool
    // and eventbus best oop architecture

    function label(tab: any) {
        const url = tab.currentURL.sjURL;

        return url.hostname.replace(/^www\./, '') || url.href; //we can do better or smthn idk idgaf
    }

</script>

<div class="slot">
    <nav aria-label="Tabs">
        <div class="tabs">
            {#each tabs as tab (tab)}
                <!--
                svelte-ignore class_directive_deprecated -->
                <div class="r" class:on={tab === active}>
                    <button class="pick" onclick={() => {onselect(tab); //alert("thered be a cool sliding anim rn but im dumb and it broke during testing")
                    }}>
                        <span class="iconickestrel">
                            {#if tab.currentURL.internal// holy shit it took forever to find this cuz of all the bs wrapping in scrammgt
                            }
                                <House />
                            {:else}
	<!-- <p>{count} is between 0 and 10</p> !-->
<img src="https://icons.duckduckgo.com/ip3/{tab.currentURL.sjURL.hostname}.ico" width="24" height="24" alt="" /> <!-- if i have to fucking debug scrammgt naming conventions and wrapping one more time holy shit-->                            {/if}
                        </span>
                        <span class="label">{label(tab)}</span>
                    </button>
                    <button class="x" aria-label="Close tab" onclick={() => onx(tab)}>
                        <X></X>
                    </button>
                </div>
            {/each}
        </div>

        <button class="new" onclick={onnew}>
            <span class="iconickestrel"><Plus /></span>
            <span class="label">new tab</span>
        </button>
    </nav>
</div>

<style>
    /* guys css is fixed by claude
    ill learn good css eventually and make it look less shit
    not over this break
     */
    /* pls stop doing bs on hover */
    .slot {
        position: relative;
        flex: 0 0 64px;
        z-index: 10;
    }

    nav {
        position: absolute;
        inset: 0 auto 0 0;
        width: 64px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px;
        overflow: hidden;
        background: #293136;
        color: #9da9a0;
        font-size: 14px;
        transition: width 0.3s cubic-bezier(0.2, 0.9, 0.3, 1);

        .tabs {
            flex: 1;
            min-height: 0;
            overflow: hidden auto;
            scrollbar-width: none;
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        button {
            font: inherit;
            color: inherit;
            background: none;
            border: 0;
            padding: 0;
            cursor: pointer;
        }

        .r, .new {
            display: flex;
            align-items: center;
            flex-shrink: 0;
            height: 42px;
            border-radius: 4px;
            white-space: nowrap;
        }

        .r {
            &:hover {
                background: #333c43;
                color: #d3c6aa;
            }
            &.on {
                background: #434f55;
                color: #d3c6aa;
            }
        }

        .pick {
            display: flex;
            align-items: center;
            flex: 1 1 0;
            min-width: 44px;
            height: 100%;
            overflow: hidden;
            text-align: left;
        }

        .iconickestrel {
            flex: 0 0 44px;
            display: grid;  /* did yk svgs are still pieces of shit */
            place-items: center; /* did yk svgs are pieces of shit */
            text-align: center;
            font-weight: 700;
            color: #a7c080;
        }

        .label {
            overflow: hidden;
            text-overflow: ellipsis;
            opacity: 0;
            transition: opacity 0.15s;
        }

        .x {
            flex: 0 0 30px;
            height: 30px;
            display: grid;
            place-items: center; /* did yk svgs are pieces of shit */
            margin-right: 4px;
            border-radius: 4px;
            opacity: 0;
            &:hover {
                background: #e67e80;
                color: #222a2f;
            }
        }

        .new {
            background: #a7c080;
            color: #222a2f;
            font-weight: 700;

            &:hover {
                background: #b5cc95;
            }
            .iconickestrel {
                color: #222a2f;
            }
        }

        /* expandd */
        &:is(:hover, :has(:focus-visible)) {
            width: 290px;

            .label {
                opacity: 1;
            }
            .r:hover .x,
            .x:focus-visible {
                opacity: 1;
            }

            /* shrink */
            .pick {
                flex-shrink: 1;
            }
        }
    }
</style>