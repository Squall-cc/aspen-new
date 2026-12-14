<div id="frame">
    {#if getActive()}
        <div id="{Tab}">
            
        </div>
    {/if}
</div>

<script lang="ts">
    import {Tab, getActive} from "./scramMgt"
    let { url } = $props();
    let thisTab = new Tab();
    thisTab.navigate(url);

</script>

