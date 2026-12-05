// Thay các đoạn chỉ chứa [[visual:N]] hoặc [[stats]] bằng hình minh họa khai báo trong frontmatter.
import { renderVisual, renderStats } from './viz.mjs';

const RE = /^\[\[(visual|stats)(?::(\d+))?\]\]$/;

export default function remarkEmbeds() {
  return (tree, file) => {
    const fm = file.data?.astro?.frontmatter || {};
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type === 'paragraph' && child.children?.length === 1 && child.children[0].type === 'text') {
          const m = child.children[0].value.trim().match(RE);
          if (m) {
            if (m[1] === 'stats') return { type: 'html', value: renderStats(fm.stats) };
            const v = (fm.visuals || [])[Number(m[2] || 0)];
            if (!v) throw new Error(`[[visual:${m[2]}]] không có trong frontmatter "visuals" (${file.path})`);
            return { type: 'html', value: renderVisual(v) };
          }
        }
        walk(child);
        return child;
      });
    };
    walk(tree);
  };
}
