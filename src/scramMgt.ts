class ScramURL {
    public sjURL: URL;

    constructor(thisURL: URL) {
        this.sjURL = thisURL;
    }
}

class TabHistoryItem {
    public sURL: ScramURL;
    constructor(public thisURL: ScramURL) {
        this.sURL = thisURL;
    }
    public getURL() {
        return this.sURL;
    }
}

class TabHistory {
    private sHistory: TabHistoryItem[] = [];
    constructor() {
    }

    public addHistory(thisHistory: TabHistoryItem) {
        this.sHistory.push(thisHistory)
    }

    public getHistory() {
        return this.sHistory;
    }
}

class Tab {
    public currentURL: ScramURL = new ScramURL(new URL("aspen://home"));
    public history: TabHistory = new TabHistory();
    private errorString: any;
    constructor() {
    }
    public navigate(thisURL: ScramURL) {
        if (true) {// if the thing navigates suffessfuckky
            this.currentURL = thisURL;
            this.history.addHistory(new TabHistoryItem(thisURL));
        } else {
            this.history.addHistory(new TabHistoryItem(new ScramURL(new URL(`aspen://error/${(this.errorString)}`))));
        }

    }
}

let active:boolean = false;
export function setActive(myactive: boolean) {
    active = myactive;
}
export function getActive() {
    return active;
}

export {ScramURL, TabHistory, Tab, TabHistoryItem}