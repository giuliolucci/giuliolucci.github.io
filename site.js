// email: assembled in the browser so simple scrapers don't find it in the page source
(function () {
  const u = ["giulio", "lucci"].join("."), d = ["uniroma1", "it"].join(".");
  const addr = u + "@" + d;
  const em = document.getElementById("em");
  if (em) em.innerHTML = `<a href="mailto:${addr}">${addr}</a>`;
  document.querySelectorAll("a.mail").forEach(a => a.href = "mailto:" + addr);
})();

// external links (other websites and PDFs) open in a new tab
(function () {
  function mark(root) {
    root.querySelectorAll('a[href]').forEach(a => {
      const h = a.getAttribute('href');
      if (/^https?:\/\//i.test(h) || /\.pdf$/i.test(h)) { a.target = '_blank'; a.rel = 'noopener'; }
    });
  }
  mark(document);
  new MutationObserver(() => mark(document)).observe(document.body, { childList: true, subtree: true });
})();

// News: show only the most recent items; the rest open with a button
(function () {
  const NEWS_SHOWN = 5;
  const list = document.getElementById('newslist');
  if (!list) return;
  const items = list.querySelectorAll(':scope > li');
  if (items.length <= NEWS_SHOWN) return;
  items.forEach((li, i) => { if (i >= NEWS_SHOWN) li.classList.add('older'); });
  const btn = document.createElement('button');
  btn.className = 'news-toggle';
  const n = items.length - NEWS_SHOWN;
  const label = () => list.classList.contains('expanded') ? 'Show fewer' : `Show older news (${n})`;
  btn.textContent = label();
  btn.onclick = () => { list.classList.toggle('expanded'); btn.textContent = label(); };
  list.after(btn);
})();

// Visitor statistics: count PDF downloads as GoatCounter events.
// Does nothing until the GoatCounter line in the HTML pages is switched on.
document.addEventListener('click', function (e) {
  const a = e.target.closest && e.target.closest('a[href$=".pdf"]');
  if (!a || !window.goatcounter || !window.goatcounter.count) return;
  const file = a.getAttribute('href').split('/').pop();
  window.goatcounter.count({ path: 'pdf-' + file, title: 'PDF: ' + file, event: true });
});
