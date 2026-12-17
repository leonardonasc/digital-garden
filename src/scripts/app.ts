const root = document.documentElement;
const themeButtons = document.querySelectorAll<HTMLElement>('[data-theme-toggle]');
const themeLabel = document.querySelector<HTMLElement>('[data-theme-label]');

function setTheme(theme: 'light' | 'dark') {
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171a17' : '#f7f8f6');
  themeLabel && (themeLabel.textContent = theme === 'dark' ? 'Tema claro' : 'Tema escuro');
  try { localStorage.setItem('digital-garden-theme', theme); } catch {}
  renderMermaid();
}

themeButtons.forEach((button) => button.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark')));

const sidebar = document.querySelector<HTMLElement>('#sidebar');
document.querySelectorAll('[data-sidebar-open]').forEach((button) => button.addEventListener('click', () => root.classList.add('sidebar-open')));
document.querySelectorAll('[data-sidebar-close]').forEach((button) => button.addEventListener('click', () => root.classList.remove('sidebar-open')));
sidebar?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => root.classList.remove('sidebar-open')));

const treeNodes = [...(sidebar?.querySelectorAll<HTMLElement>('[data-tree-key]') ?? [])];
const treeByKey = new Map(treeNodes.map((node) => [node.dataset.treeKey ?? '', node]));
function refreshTreeVisibility() {
  for (const node of treeNodes) {
    let parentKey = node.dataset.treeParent ?? '';
    let visible = true;
    while (parentKey) {
      const parent = treeByKey.get(parentKey);
      if (!parent || parent.querySelector<HTMLButtonElement>('[data-tree-toggle]')?.getAttribute('aria-expanded') !== 'true') {
        visible = false;
        break;
      }
      parentKey = parent.dataset.treeParent ?? '';
    }
    node.hidden = !visible;
  }
}
sidebar?.querySelectorAll<HTMLButtonElement>('[data-tree-toggle]').forEach((button) => button.addEventListener('click', () => {
  const expanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!expanded));
  const label = button.closest<HTMLElement>('[data-tree-key]')?.querySelector('.category-label')?.textContent?.trim() ?? '';
  button.setAttribute('aria-label', `${expanded ? 'Expandir' : 'Recolher'} ${label}`);
  refreshTreeVisibility();
}));
refreshTreeVisibility();


const search = document.querySelector<HTMLInputElement>('#garden-search');
const searchWrap = document.querySelector<HTMLElement>('#search-wrap');
const results = document.querySelector<HTMLElement>('#search-results');
const indexElement = document.querySelector<HTMLScriptElement>('#notes-index');
type SearchItem = { title: string; description: string; tags: string[]; text: string; url: string; category: string };
let searchIndex: SearchItem[] = [];
try { searchIndex = JSON.parse(indexElement?.textContent ?? '[]') as SearchItem[]; } catch {}

function runSearch() {
  if (!search || !results) return;
  const query = search.value.trim().toLocaleLowerCase('pt-BR');
  if (!query) { results.hidden = true; results.innerHTML = ''; return; }
  const matches = searchIndex.filter((item) => `${item.title} ${item.description} ${item.tags.join(' ')} ${item.text}`.toLocaleLowerCase('pt-BR').includes(query)).slice(0, 8);
  results.innerHTML = matches.length
    ? matches.map((item) => `<a class="search-result" href="${escapeAttr(item.url)}"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.category)}${item.description ? ` · ${escapeHtml(item.description)}` : ''}</span></a>`).join('')
    : '<p class="search-empty">Nenhuma anotação encontrada.</p>';
  results.hidden = false;
}

search?.addEventListener('input', runSearch);
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Node) || searchWrap?.contains(event.target)) return;
  if (results) results.hidden = true;
});
document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search?.focus(); }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f' && contentSearch && markdownContent && contentFindPopover) {
    event.preventDefault();
    openContentFind();
    return;
  }
  if (event.key === 'Escape') {
    if (contentFindPopover && !contentFindPopover.hidden) closeContentFind(true);
    if (results) results.hidden = true;
    root.classList.remove('sidebar-open');
  }
});

document.querySelectorAll<HTMLButtonElement>('.expressive-code .copy button').forEach((button) => {
  button.title = 'Copiar código';
  button.dataset.copied = 'Copiado!';
});

function escapeHtml(value: string) { return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;'); }
function escapeAttr(value: string) { return escapeHtml(value); }

const sourcePath = document.body.dataset.notePath;
if (sourcePath) {
  const sourceUrl = new URL(`/conteudo/${sourcePath}.md`, location.origin);
  document.querySelectorAll<HTMLAnchorElement>('.markdown-body a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || /^(?:[a-z]+:|\/\/|#)/i.test(href)) return;
    const resolved = new URL(href, sourceUrl);
    if (resolved.pathname.toLowerCase().endsWith('.md')) {
      const notePath = resolved.pathname.replace(/^\/conteudo\//, '').replace(/\.md$/i, '');
      link.href = `/nota/${notePath}${resolved.search}${resolved.hash}`;
    } else if (!resolved.pathname.startsWith('/nota/')) {
      link.href = `${resolved.pathname}${resolved.search}${resolved.hash}`;
    }
  });
  document.querySelectorAll<HTMLImageElement>('.markdown-body img[src]').forEach((image) => {
    const src = image.getAttribute('src');
    if (!src || /^(?:[a-z]+:|\/\/|\/)/i.test(src)) return;
    image.src = new URL(src, sourceUrl).pathname;
  });
}

const contentSearch = document.querySelector<HTMLInputElement>('#note-content-search');
const contentFindPopover = document.querySelector<HTMLElement>('[data-note-find]');
const contentFindTrigger = document.querySelector<HTMLButtonElement>('[data-note-find-open]');
const contentFindClose = document.querySelector<HTMLButtonElement>('[data-note-find-close]');
const contentSearchCount = document.querySelector<HTMLElement>('[data-note-find-count]');
const contentFindPrev = document.querySelector<HTMLButtonElement>('[data-note-find-prev]');
const contentFindNext = document.querySelector<HTMLButtonElement>('[data-note-find-next]');
const markdownContent = document.querySelector<HTMLElement>('.markdown-body');
let contentMatches: HTMLElement[] = [];
let activeContentMatch = -1;

function openContentFind() {
  if (!contentSearch || !contentFindPopover || !markdownContent) return;
  contentFindPopover.hidden = false;
  contentFindTrigger?.setAttribute('aria-expanded', 'true');
  contentSearch.focus();
  contentSearch.select();
}

function closeContentFind(restoreFocus = false) {
  if (!contentSearch || !contentFindPopover) return;
  contentFindPopover.hidden = true;
  contentFindTrigger?.setAttribute('aria-expanded', 'false');
  contentSearch.value = '';
  searchNoteContent();
  if (restoreFocus) contentFindTrigger?.focus({ preventScroll: true });
}

function clearContentMatches() {
  markdownContent?.querySelectorAll<HTMLElement>('.note-search-hit').forEach((mark) => {
    mark.replaceWith(document.createTextNode(mark.textContent ?? ''));
  });
  markdownContent?.normalize();
  contentMatches = [];
  activeContentMatch = -1;
}

function searchNoteContent() {
  if (!contentSearch || !markdownContent) return;
  clearContentMatches();
  const query = contentSearch.value.trim();
  if (!query) {
    if (contentSearchCount) contentSearchCount.textContent = '';
    if (contentFindPrev) contentFindPrev.disabled = true;
    if (contentFindNext) contentFindNext.disabled = true;
    return;
  }

  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const matcher = new RegExp(escapedQuery, 'gi');
  const walker = document.createTreeWalker(markdownContent, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  while (walker.nextNode()) {
    const textNode = walker.currentNode as Text;
    const parent = textNode.parentElement;
    if (parent && !parent.closest('script, style, button, svg, mark, .katex, .mermaid-diagram')) textNodes.push(textNode);
  }

  for (const textNode of textNodes) {
    matcher.lastIndex = 0;
    const text = textNode.nodeValue ?? '';
    const matches = [...text.matchAll(matcher)];
    if (!matches.length) continue;
    const fragment = document.createDocumentFragment();
    let lastIndex = 0;
    for (const match of matches) {
      const start = match.index ?? 0;
      if (start > lastIndex) fragment.append(document.createTextNode(text.slice(lastIndex, start)));
      const mark = document.createElement('mark');
      mark.className = 'note-search-hit';
      mark.textContent = match[0];
      contentMatches.push(mark);
      fragment.append(mark);
      lastIndex = start + match[0].length;
    }
    if (lastIndex < text.length) fragment.append(document.createTextNode(text.slice(lastIndex)));
    textNode.replaceWith(fragment);
  }

  const count = contentMatches.length;
  if (count) {
    activeContentMatch = 0;
    contentMatches[0].classList.add('is-current');
    contentMatches[0].scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  }
  if (contentSearchCount) contentSearchCount.textContent = count ? `1 de ${count}` : 'Nenhum resultado';
  if (contentFindPrev) contentFindPrev.disabled = count === 0;
  if (contentFindNext) contentFindNext.disabled = count === 0;
}

function navigateContentMatches(direction: -1 | 1) {
  if (!contentMatches.length) return;
  if (activeContentMatch >= 0) contentMatches[activeContentMatch]?.classList.remove('is-current');
  activeContentMatch = activeContentMatch < 0
    ? direction > 0 ? 0 : contentMatches.length - 1
    : (activeContentMatch + direction + contentMatches.length) % contentMatches.length;
  const match = contentMatches[activeContentMatch];
  match.classList.add('is-current');
  contentSearchCount && (contentSearchCount.textContent = `${activeContentMatch + 1} de ${contentMatches.length}`);
  match.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
}

contentSearch?.addEventListener('input', searchNoteContent);
contentSearch?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeContentFind(true);
  } else if (event.key === 'Enter' && contentMatches.length) {
    event.preventDefault();
    navigateContentMatches(event.shiftKey ? -1 : 1);
  }
});
contentFindTrigger?.addEventListener('click', openContentFind);
contentFindClose?.addEventListener('click', () => closeContentFind(true));
contentFindPrev?.addEventListener('click', () => navigateContentMatches(-1));
contentFindNext?.addEventListener('click', () => navigateContentMatches(1));

async function renderMermaid() {
  const blocks = [...document.querySelectorAll<HTMLElement>('.markdown-body pre[data-language="mermaid"], .markdown-body .mermaid-diagram[data-mermaid-source]')];
  if (!blocks.length) return;
  const { default: mermaid } = await import('mermaid');
  const dark = root.dataset.theme === 'dark';
  mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: dark ? 'dark' : 'default', fontFamily: 'system-ui, sans-serif' });
  for (const [index, code] of blocks.entries()) {
    const isRendered = code.classList.contains('mermaid-diagram');
    const pre = code;
    const wrapper = isRendered ? code : pre.closest('.expressive-code');
    const source = isRendered
      ? code.dataset.mermaidSource ?? ''
      : [...pre.querySelectorAll<HTMLElement>('.ec-line .code')].map((line) => line.textContent ?? '').join('\n') || pre.textContent || '';
    if (!pre || !source.trim()) continue;
    const container = isRendered ? code : document.createElement('div');
    container.className = 'mermaid-diagram';
    container.dataset.mermaidSource = source;
    try {
      const { svg } = await mermaid.render(`garden-diagram-${index}`, source);
      container.innerHTML = svg;
      if (!isRendered) (wrapper ?? pre).replaceWith(container);
    } catch (error) {
      container.classList.add('mermaid-error');
      container.textContent = `Não foi possível renderizar este diagrama: ${error instanceof Error ? error.message : 'sintaxe inválida'}`;
      if (!isRendered) (wrapper ?? pre).replaceWith(container);
    }
  }
}

renderMermaid();

const headings = [...document.querySelectorAll<HTMLElement>('.markdown-body h2[id], .markdown-body h3[id], .markdown-body h4[id]')];
const tocLinks = [...document.querySelectorAll<HTMLAnchorElement>('.toc-link')];
if ('IntersectionObserver' in window && headings.length && tocLinks.length) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      tocLinks.forEach((link) => link.classList.toggle('is-current', link.hash === `#${entry.target.id}`));
    }
  }, { rootMargin: '-10% 0px -78% 0px' });
  headings.forEach((heading) => observer.observe(heading));
}

const filterForm = document.querySelector<HTMLFormElement>('#note-filters');
const categoryFilter = document.querySelector<HTMLSelectElement>('#filter-category');
const tagFilter = document.querySelector<HTMLSelectElement>('#filter-tag');
const collectionSearch = document.querySelector<HTMLInputElement>('#collection-search');
const sortNotes = document.querySelector<HTMLSelectElement>('#sort-notes');
const noteCards = [...document.querySelectorAll<HTMLElement>('.note-list-item')];
const filteredCount = document.querySelector<HTMLElement>('#filtered-count');
const noFilterResults = document.querySelector<HTMLElement>('#no-filter-results');

if (filterForm && noteCards.length) {
  const params = new URLSearchParams(location.search);
  if (categoryFilter && params.has('categoria')) categoryFilter.value = params.get('categoria') ?? '';
  if (tagFilter && params.has('tag')) tagFilter.value = params.get('tag') ?? '';

  const applyFilters = () => {
    const category = categoryFilter?.value ?? '';
    const tag = tagFilter?.value ?? '';
    const query = collectionSearch?.value.trim().toLocaleLowerCase('pt-BR') ?? '';
    let visible = 0;
    for (const card of noteCards) {
      const cardCategory = card.dataset.category ?? '';
      const matches = (!category || cardCategory === category || cardCategory.startsWith(`${category}/`))
        && (!tag || (card.dataset.tags ?? '').split('|').includes(tag))
        && (!query || (card.dataset.search ?? '').includes(query));
      card.hidden = !matches;
      if (matches) visible += 1;
    }
    if (filteredCount) filteredCount.textContent = `Exibindo ${visible} de ${noteCards.length} ${noteCards.length === 1 ? 'anotação' : 'anotações'}`;
    if (noFilterResults) noFilterResults.hidden = visible > 0;
    const sortedCards = [...noteCards].sort((a, b) => sortNotes?.value === 'title'
      ? (a.dataset.title ?? '').localeCompare(b.dataset.title ?? '', 'pt-BR')
      : Number(b.dataset.updated ?? 0) - Number(a.dataset.updated ?? 0));
    sortedCards.forEach((card) => card.parentElement?.append(card));
    const next = new URL(location.href);
    for (const [key, value] of [['categoria', category], ['tag', tag]]) {
      if (value) next.searchParams.set(key, value); else next.searchParams.delete(key);
    }
    history.replaceState(null, '', `${next.pathname}${next.search}${next.hash}`);
  };
  filterForm.addEventListener('change', applyFilters);
  collectionSearch?.addEventListener('input', applyFilters);
  sortNotes?.addEventListener('change', applyFilters);
  filterForm.addEventListener('reset', () => requestAnimationFrame(applyFilters));
  applyFilters();
}
