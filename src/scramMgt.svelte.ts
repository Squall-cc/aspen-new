class ScramURL {
    sjURL: URL;
    constructor(sjURL: URL) {
        this.sjURL = sjURL;
    }
}

class TabHistoryItem {
    url: ScramURL;
    constructor(url: ScramURL) {
        this.url = url;
    }

    getURL() {
        return this.url;
    }
}

class TabHistory {
    private items: TabHistoryItem[] = [];

    add(item: TabHistoryItem) {
        this.items.push(item);
    }

    getAll() {
        return this.items;
    }
}

class Tab {
    currentURL: ScramURL = $state.raw(new ScramURL(new URL("aspen://home")));
    history = new TabHistory();

    constructor(url?: ScramURL) {
        if (url) this.currentURL = url;
        this.history.add(new TabHistoryItem(this.currentURL));
    }

    navigate(url: ScramURL) {
        this.currentURL = url;
        this.history.add(new TabHistoryItem(url));
    }
}

export { ScramURL, TabHistoryItem, TabHistory, Tab };