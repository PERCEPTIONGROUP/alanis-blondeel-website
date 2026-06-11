// Custom next/image loader used only for the static GitHub Pages export.
// It prepends the base path to local images so they resolve under the repo
// sub-path (e.g. /alanis-blondeel-website/works/foo.jpg). External URLs pass
// through unchanged. NEXT_PUBLIC_BASE_PATH is inlined at build time.
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function pagesImageLoader({ src }) {
  if (/^https?:\/\//.test(src)) return src;
  return `${base}${src}`;
}
