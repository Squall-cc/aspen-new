import { readdirSync, readFileSync, writeFileSync, statSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';

const buildDir = 'dist';

// Runs inside the SVG document before the app. In an XML document
// document.createElement makes elements without the HTML namespace, so Svelte
// (and <template>) breaks. Point HTML elements at the XHTML namespace instead.
const svgShim = `<script>
if (!document.head) {
    Object.defineProperty(document, 'head', {
        configurable: true,
        get: () => document.querySelector('head')
    });
}
if (!document.body) {
    Object.defineProperty(document, 'body', {
        configurable: true,
        get: () => document.querySelector('body')
    });
}
if (document.documentElement.namespaceURI === 'http://www.w3.org/2000/svg') {
    const HTML_NS = 'http://www.w3.org/1999/xhtml';
    const orig = document.createElement.bind(document);
    document.createElement = function (tag, opts) {
        try {
            return document.createElementNS(HTML_NS, tag);
        } catch (e) {
            return orig(tag, opts);
        }
    };
    // In an XML document, innerHTML parses fragments as XML, so <svg> icons
    // land in the XHTML namespace. Parse them as HTML and import the nodes.
    const innerHtmlDesc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    if (innerHtmlDesc && innerHtmlDesc.set) {
        Object.defineProperty(Element.prototype, 'innerHTML', {
            configurable: true,
            enumerable: innerHtmlDesc.enumerable,
            get: innerHtmlDesc.get,
            set: function (value) {
                if (this.namespaceURI === HTML_NS && this.localName === 'template') {
                    const doc = new DOMParser().parseFromString(
                        '<!doctype html><html><body>' + value + '</body></html>',
                        'text/html'
                    );
                    const target = this.content || this;
                    while (target.firstChild) target.removeChild(target.firstChild);
                    for (const node of Array.from(doc.body.childNodes)) {
                        target.appendChild(document.importNode(node, true));
                    }
                    return;
                }
                innerHtmlDesc.set.call(this, value);
            }
        });
    }
}
</script>`;

// XML documents do not run <script type="module">, and a blob iframe cannot
// register a service worker. So keep the code as text and load it with a
// dynamic import from a classic script, like the old SvelteKit build did.
const moduleLoader = `<script>
(function () {
    var src = document.getElementById('app-module').textContent;
    var url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    import(url).catch(function (e) { console.error(e); });
})();
</script>`;

// Fix a single start tag: XML needs a value on every attribute and a closed form.
function fixTag(tag) {
    const m = tag.match(/^<([A-Za-z][\w:.-]*)([\s\S]*?)(\/?)>$/);
    if (!m) return tag;
    const [, name, attrPart, slash] = m;
    const attrs = attrPart.replace(
        /([^\s"'>/=]+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'>]+))?/g,
        (whole, attrName, val) => (val === undefined ? `${attrName}=""` : whole)
    );
    return `<${name}${attrs}${slash}>`;
}

function fixAttrs(html) {
    return html.replace(/<\/?[A-Za-z][^>]*>/g, (tag) => fixTag(tag));
}

// ai gen html to xhtml+svg script
function walk(dir) {
    for (const entry of readdirSync(dir)) {
        const path = join(dir, entry);
        const s = statSync(path);

        if (s.isDirectory()) {
            walk(path);
        } else if (path.endsWith('.html')) {
            const svgPath = path.replace(/\.html$/, '.svg');
            let html = readFileSync(path, 'utf8');

            html = html.replace(/<!doctype html>/i, '');
            html = html.replace(
                /<html(?![^>]*\bxmlns=)/i,
                '<html xmlns="http://www.w3.org/1999/xhtml"'
            );
            html = html.replace(/<head\b[^>]*>/i, (head) => `${head}${svgShim}`);

            // Turn the app module script into inert text and load it later.
            html = html.replace(
                /<script\b([^>]*)\btype=["']?module["']?([^>]*)>([\s\S]*?)<\/script>/gi,
                (_, before, after, body) => `<script type="text/plain" id="app-module">${body}</script>`
            );
            const bodyClose = html.toLowerCase().lastIndexOf('</body>');
            if (bodyClose !== -1) {
                html = html.slice(0, bodyClose) + moduleLoader + html.slice(bodyClose);
            }

            // Pull out script/style blocks so their code is not touched by tag fixes.
            const blocks = [];
            html = html.replace(
                /<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/gi,
                (_, tag, attrs, body) => {
                    const open = fixTag(`<${tag}${attrs}>`);
                    const trimmed = body.trim();
                    let wrapped = body;
                    if (tag.toLowerCase() === 'script') {
                        if (trimmed && !/^<!\[CDATA\[/.test(trimmed)) {
                            wrapped = `//<![CDATA[\n${body}\n//]]>`;
                        }
                    } else if (trimmed && !/^<!\[CDATA\[/.test(trimmed)) {
                        wrapped = `/*<![CDATA[*/\n${body}\n/*]]>*/`;
                    }
                    const marker = `\u0000BLOCK${blocks.length}\u0000`;
                    blocks.push(`${open}${wrapped}</${tag}>`);
                    return marker;
                }
            );

            html = fixAttrs(html);
            html = html.replace(
                /<(meta|link|br|hr|img|input|source)([^>]*?)(?<!\/)>/gi,
                '<$1$2 />'
            );

            html = html.replace(/\u0000BLOCK(\d+)\u0000/g, (_, i) => blocks[Number(i)]);

            const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <foreignObject width="100%" height="100%">
    ${html.trim()}
  </foreignObject>
</svg>
`;

            writeFileSync(svgPath, svg);
            // the build output is index.svg + sw.js only; the .html is an
            // intermediate, so drop it
            unlinkSync(path);
        }
    }
}

walk(buildDir);
console.log('built .svg (html removed)');
