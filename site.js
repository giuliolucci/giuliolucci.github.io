// email: assembled in the browser so simple scrapers don't find it in the page source
(function () {
  const u = ["giulio", "lucci"].join("."), d = ["uniroma1", "it"].join(".");
  const addr = u + "@" + d;
  const em = document.getElementById("em");
  if (em) em.innerHTML = `<a href="mailto:${addr}">${addr}</a>`;
  document.querySelectorAll("a.mail").forEach(a => a.href = "mailto:" + addr);
})();
