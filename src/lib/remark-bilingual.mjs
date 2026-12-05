// Song ngữ trong thân bài Markdown:
//  - Đoạn văn bắt đầu bằng "[en] " là bản tiếng Anh của đoạn ngay trước → <p class="l-en">
//  - Trong tiêu đề, ô bảng, mục danh sách: "Tiếng Việt [en] English" → hai span l-vi / l-en
const MARK = '[en]';

function splitInline(node) {
  const kids = node.children || [];
  const i = kids.findIndex((c) => c.type === 'text' && c.value.includes(MARK));
  if (i < 0) return false;
  const t = kids[i].value;
  const k = t.indexOf(MARK);
  if (node.type === 'paragraph' && i === 0 && t.slice(0, k).trim() === '') {
    kids[0] = { ...kids[0], value: t.slice(k + MARK.length).trimStart() };
    node.data = node.data || {};
    node.data.hProperties = { ...(node.data.hProperties || {}), className: ['l-en'] };
    return true;
  }
  const before = t.slice(0, k).trimEnd();
  const after = t.slice(k + MARK.length).trimStart();
  node.children = [
    { type: 'html', value: '<span class="l-vi">' },
    ...kids.slice(0, i),
    ...(before ? [{ type: 'text', value: before }] : []),
    { type: 'html', value: '</span><span class="l-en">' },
    ...(after ? [{ type: 'text', value: after }] : []),
    ...kids.slice(i + 1),
    { type: 'html', value: '</span>' },
  ];
  return true;
}

export default function remarkBilingual() {
  return (tree) => {
    const walk = (node) => {
      if (['paragraph', 'heading', 'tableCell'].includes(node.type)) splitInline(node);
      (node.children || []).forEach(walk);
    };
    walk(tree);
  };
}
