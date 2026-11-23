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
