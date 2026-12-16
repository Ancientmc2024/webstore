(function () {
  if (document.querySelector(".chaya-navbar")) return;

  var path = (window.location.pathname || "").toLowerCase();
  var tabs = [
    { label: "HOME", href: "index.html", match: ["index.html", "/"] },
    { label: "SHOP", href: "shop.html", match: ["shop.html"] },
    { label: "RULES", href: "index.html#rules", match: [] },
    { label: "STATUS", href: "status.html", match: ["status.html"] },
    { label: "ECONOMY", href: "economy.html", match: ["economy.html", "rumus_ekonomi.html"] },
    { label: "MONITOR", href: "monitor.html", match: ["monitor.html"] },
    { label: "GALLERY", href: "dokumentasi.html", match: ["dokumentasi.html"] }
  ];

  function isActive(tab) {
    for (var i = 0; i < tab.match.length; i++) {
      var m = tab.match[i];
      if (m === "/" && (path === "/" || path === "")) return true;
      if (m !== "/" && path.indexOf(m) !== -1) return true;
    }
    return false;
  }

  var desktopLinks = tabs.map(function (t) {
    return '<li><a href="' + t.href + '"' + (isActive(t) ? ' class="active"' : '') + '>' + t.label + '</a></li>';
  }).join("");

  var mobileLinks = tabs.map(function (t) {
    return '<a href="' + t.href + '"' + (isActive(t) ? ' class="active"' : '') + '>' + t.label + '</a>';
  }).join("");

  var header = document.createElement("header");
  header.className = "chaya-navbar";
  header.innerHTML =
    '<div class="chaya-nav-inner">' +
      '<a href="index.html" class="chaya-nav-brand">' +
        '<img src="assets/logo.png" alt="Chaya SMP Logo">' +
        '<span class="chaya-nav-brand-text">CHAYA <span>SMP</span></span>' +
      '</a>' +
      '<ul class="chaya-nav-links">' + desktopLinks + '</ul>' +
      '<div class="chaya-nav-actions">' +
        '<a href="https://discord.gg/chayasmp" target="_blank" rel="noopener" class="chaya-btn-discord">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>' +
          'Discord' +
        '</a>' +
        '<button class="chaya-nav-toggle" id="chayaNavToggle" aria-label="Toggle navigation" aria-expanded="false">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
        '</button>' +
      '</div>' +
    '</div>' +
    '<div class="chaya-mobile-drawer" id="chayaMobileDrawer">' + mobileLinks + '</div>';

  document.body.insertBefore(header, document.body.firstChild);

  var toggle = document.getElementById("chayaNavToggle");
  var drawer = document.getElementById("chayaMobileDrawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      var open = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
})();
