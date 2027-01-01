declare module 'virtual:dynamo-runtime' {
    export const conduitWorkerSource: string;
    export const epoxySource: string;
}

declare module 'dynamo-proxy/host' {
    export interface DynamoFrame {
        element: HTMLIFrameElement;
        go(input: string): void;
        readonly url: string | null;
        back(): void;
        forward(): void;
        reload(): void;
        onnavigate(fn: (url: string) => void): () => boolean;
    }

    export class Dynamo {
        constructor(opts?: {
            base?: string;
            codec?: 'plain' | 'xor';
            search?: string;
            debug?: boolean;
            transport?: 'conduit' | 'auto' | 'http' | 'mux';
            directWebSockets?: string[];
            webrtc?: { iceServers?: { urls: string | string[]; username?: string; credential?: string }[]; direct?: boolean };
            conduit?: { wisp?: string; module?: string };
        });
        ready: Promise<ServiceWorkerRegistration>;
        encode(url: string): string;
        decode(url: string): string | null;
        resolve(input: string): string;
        frame(iframe: HTMLIFrameElement): DynamoFrame;
    }
}
