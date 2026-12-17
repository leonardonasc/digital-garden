const labels = new Set(['note', 'info', 'tip', 'warning', 'danger']);

export function remarkCallouts() {
  return (tree) => {
    visit(tree);
  };
}

function visit(node) {
  if (!node || typeof node !== 'object' || !Array.isArray(node.children)) return;
  for (const child of node.children) {
    if (child.type === 'blockquote') {
      const paragraph = child.children?.find((item) => item.type === 'paragraph');
      const text = paragraph?.children?.[0];
      const match = text?.type === 'text' ? text.value.match(/^\[!(NOTE|INFO|TIP|WARNING|DANGER)\]\s*/i) : null;
      if (match) {
        const kind = match[1].toLowerCase();
        if (labels.has(kind)) {
          text.value = text.value.slice(match[0].length);
          if (!text.value) paragraph.children.shift();
          child.data ??= {};
          child.data.hProperties = { ...(child.data.hProperties ?? {}), className: [`callout`, `callout-${kind}`], 'data-callout': kind };
        }
      }
    }
    visit(child);
  }
}
