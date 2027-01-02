import { Dynamo, type DynamoFrame } from "dynamo-proxy/host";
import { conduitWorkerSource, epoxySource } from "virtual:dynamo-runtime";
import { wispUrl } from "./constants";

// START CLAUDE SINGLEFILE SLOP

const blobUrl = (source: string) =>
    URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));


const conduitWorkerUrl = blobUrl(conduitWorkerSource);
const epoxyUrl = blobUrl(epoxySource);

if (typeof window !== 'undefined' && 'SharedWorker' in window) {
    const NativeSharedWorker = window.SharedWorker;
    const isConduitWorker = (url: unknown) => {
        try {
            return new URL(String(url), location.href).pathname.endsWith('/conduit-worker.js');
        } catch {
            return false;
        }
    };
    window.SharedWorker = new Proxy(NativeSharedWorker, {
        construct(target, args) {
            const [url, options] = args;
            if (isConduitWorker(url)) args = [conduitWorkerUrl, options];
            return Reflect.construct(target, args);
        },
    });
}

(Dynamo as unknown as { reachable: () => Promise<boolean> }).reachable = () =>
    Promise.resolve(true);

const dy = new Dynamo({
    base: "/",
    conduit: {
        wisp: wispUrl.replace(/^http/, "ws"),
        module: epoxyUrl,
    },
});

// END CLAUDE SINGLEFILE SLOP

class ScramURL {
    sjURL: URL;
    constructor(sjURL: URL) {
        this.sjURL = sjURL;
    }

    get internal() {
        return this.sjURL.protocol === "aspen:";
    }

    //address bar text
    static from(input: string) {
        const text = input.trim();
        return new ScramURL(new URL(text.startsWith("aspen:") ? text : dy.resolve(text)));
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
    index = $state(-1);

    // drop forward entries
    add(item: TabHistoryItem) {
        this.items.length = this.index + 1;
        this.items.push(item);
        this.index = this.items.length - 1;
    }

    get canGoBack() {
        return this.index > 0;
    }

    get canGoForward() {
        return this.index < this.items.length - 1;
    }

    back() {
        return this.canGoBack ? this.items[--this.index] : undefined;
    }

    forward() {
        return this.canGoForward ? this.items[++this.index] : undefined;
    }

    getAll() {
        return this.items;
    }
}

class Tab {
    currentURL: ScramURL = $state.raw(new ScramURL(new URL("aspen://home")));
    history = new TabHistory();
    reloads = $state(0);

    constructor(url?: ScramURL) {
        if (url) this.currentURL = url;
        this.history.add(new TabHistoryItem(this.currentURL));
    }

    navigate(url: ScramURL) {
        this.currentURL = url;
        alert("this is using merc wisp for testing so pls dont do overuse")
        this.history.add(new TabHistoryItem(url));
    }

    go(input: string) {
        this.navigate(ScramURL.from(input));
    }

    back() {
        const item = this.history.back();
        if (item) this.currentURL = item.getURL();
    }

    forward() {
        const item = this.history.forward();
        if (item) this.currentURL = item.getURL();
    }

    reload() {
        this.reloads++;
    }
}

const sameURL = (a: string | null, b: string) => {
    try {
        return !!a && new URL(a).href === new URL(b).href;
    } catch {
        return false;
    }
};

// uhh you give it an iframe and a tab and it mounts it :scream: idk what to name it that doesnt sound weird but doesnt sound like autism
function mountFrame(host: HTMLElement, tab: Tab) {
    const iframe = document.createElement("iframe");
    iframe.title = "tab";
    host.append(iframe);

    let frame: DynamoFrame | undefined //it not reactive cuz state fucks stuff up here (proven)
    let off: (() => void) | undefined;
    let reloads = tab.reloads;

    const sync = () => {
        const url = tab.currentURL;
        if (!(url instanceof ScramURL)) {
            console.error("Tab currentURL is not a ScramURL:", url);
            return;
        }

        iframe.hidden = url.internal;
        if (frame && !url.internal && !sameURL(frame.url, url.sjURL.href)) {
            frame.go(url.sjURL.href);
        }
    };

    dy.ready.then(() => {
            frame = dy.frame(iframe);
            off = frame.onnavigate((real) => {
                if (!sameURL(real, tab.currentURL.sjURL.href)) {
                    tab.navigate(new ScramURL(new URL(real)))}
            });
            sync();
        }).catch(
            (err) =>
        console.error("dynamo failed to start:", err)
    );

    $effect(() => {
        if (tab.reloads !== reloads) {
            reloads = tab.reloads;
            frame?.reload();
        }
        sync();
    });

    return () => {
        off?.();
        iframe.remove();
    };
}

export { ScramURL, TabHistoryItem, TabHistory, Tab, mountFrame };
