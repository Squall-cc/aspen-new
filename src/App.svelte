<script lang="ts">
    class Tab {
        name: string;

        constructor(name: string) {
            this.name = name;
        }

        goTo() {
            alert(`tab ${this.name}`)
        }
    }

    let tabs = $state([new Tab("1"), new Tab("2"), new Tab("3")]);
</script>

<div style="display: flex; flex-direction: row;" id="TabBar">
    {#each tabs as tab}
        <div class="TabTab">
            <button onclick={
        () => {
          tab.goTo()
        }
        }>
                {tab.name}
            </button>
            <button onclick={() => tabs.splice(tabs.indexOf(tab), 1)}>x</button>
        </div>
    {/each}
    <button onclick={
  () => {
    tabs.push(new Tab("new tab"));
  }
  }>new tab
    </button>
</div>