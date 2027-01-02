import type { Plugin } from 'vite';

// yo idgaf about this being vibecoded. i was gonna use a vibecoded  vite plugin anyways, but ill just get openecode to do it faster.

function minifyHtml(html: string): string {
  const parts = html.split(
    /(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<pre\b[^>]*>[\s\S]*?<\/pre>|<textarea\b[^>]*>[\s\S]*?<\/textarea>)/gi,
  );
  return parts
    .map((part, i) => {
      if (i % 2 === 1) {
        if (/^<style\b/i.test(part)) {
          const open = part.indexOf('>') + 1;
          const close = part.lastIndexOf('</style');
          return (
            part.slice(0, open) +
            minifyCss(part.slice(open, close)) +
            part.slice(close)
          );
        }
        return part;
      }
      return part
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/>\s+</g, '><')
        .replace(/\s{2,}/g, ' ')
        .trim();
    })
    .join('');
}


function minifyCss(css: string): string {
  const urlRe = /url\((['"]?)(data:[^)'"\s]+)\1\)/g;
  const counts = new Map<string, number>();
  for (const match of css.matchAll(urlRe)) {
    counts.set(match[2], (counts.get(match[2]) ?? 0) + 1);
  }
  const vars = new Map<string, string>();
  for (const [uri, count] of counts) {
    if (count > 1 && uri.length > 256) {
      vars.set(uri, `--sf-asset-${vars.size}`);
    }
  }
  let out = css
    .replace(/\/\*(?!\!)[\s\S]*?\*\//g, '')
    .trim();
  if (vars.size) {
    out = out.replace(urlRe, (full, _quote, uri: string) => {
      const name = vars.get(uri);
      return name ? `var(${name})` : full;
    });
    const decls = [...vars]
      .map(([uri, name]) => `${name}:url("${uri}")`)
      .join(';');
    out = `:root{${decls}}${out}`;
  }
  return out;
}

export function minifySingleFile(): Plugin {
  return {
    name: 'minify-singlefile',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        for (const asset of Object.values(bundle)) {
          if (asset.type !== 'asset' || !asset.fileName.endsWith('.html')) continue;
          if (typeof asset.source !== 'string') continue;
          asset.source = minifyHtml(asset.source);
        }
      },
    },
  };
}
