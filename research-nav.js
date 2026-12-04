/*
 * Shared navbar for Nicolas von Lützow's project pages.
 *
 * Usage on a project page (Bulma + Font Awesome already loaded):
 *   <nav id="research-nav" aria-label="main navigation"></nav>
 *   <script src="https://nicolasvonluetzow.github.io/research-nav.js" defer></script>
 *
 * To add a new paper, add one entry to PAPERS (newest first) and push this repo.
 * The page you are on is left out of its own dropdown automatically.
 * If this script fails to load or throws, the page renders normally without the header.
 */
(function () {
  try {
    var HOME = "https://nicolasvonluetzow.github.io/";

    var PAPERS = [
      { title: "RealRecon", url: "https://nicolasvonluetzow.github.io/RealRecon/" },
      { title: "GaussianGPT", url: "https://nicolasvonluetzow.github.io/GaussianGPT/" },
      { title: "LinPrim", url: "https://nicolasvonluetzow.github.io/LinPrim/" }
    ];

    var LAB = { title: "TUM Visual Computing", url: "https://niessnerlab.org/publications.html" };

    var nav = document.getElementById("research-nav");
    if (!nav) return;

    // Identify a page by host + path, so papers hosted on other domains never collide.
    function pageKey(u) {
      return u.host.toLowerCase() + u.pathname.replace(/\/index\.html?$/i, "").replace(/\/+$/, "").toLowerCase();
    }

    var here = pageKey(location);
    var others = PAPERS.filter(function (p) {
      return pageKey(new URL(p.url)) !== here;
    });

    function el(tag, cls, attrs) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
      return e;
    }

    function link(item) {
      var a = el("a", "navbar-item", { href: item.url });
      a.textContent = item.title;
      return a;
    }

    // Brand + mobile burger
    var brand = el("div", "navbar-brand");
    var burger = el("a", "navbar-burger", { role: "button", "aria-label": "menu", "aria-expanded": "false" });
    for (var i = 0; i < 3; i++) burger.appendChild(el("span", "", { "aria-hidden": "true" }));
    brand.appendChild(burger);

    // Menu
    var menu = el("div", "navbar-menu");
    var start = el("div", "navbar-start", { style: "flex-grow: 1; justify-content: center;" });

    var home = el("a", "navbar-item", { href: HOME, "aria-label": "Home" });
    var icon = el("span", "icon");
    icon.appendChild(el("i", "fas fa-home"));
    home.appendChild(icon);
    start.appendChild(home);

    var dd = el("div", "navbar-item has-dropdown is-hoverable");
    var ddLink = el("a", "navbar-link", { tabindex: "0", "aria-haspopup": "true" });
    ddLink.textContent = "More Research";
    // Focusable for keyboard users only; a mouse click shouldn't pin the dropdown open.
    ddLink.addEventListener("mousedown", function (e) { e.preventDefault(); });
    var ddMenu = el("div", "navbar-dropdown");
    others.forEach(function (p) { ddMenu.appendChild(link(p)); });
    ddMenu.appendChild(link(LAB));
    dd.appendChild(ddLink);
    dd.appendChild(ddMenu);
    start.appendChild(dd);

    menu.appendChild(start);

    nav.textContent = "";
    nav.classList.add("navbar");
    nav.setAttribute("role", "navigation");
    nav.appendChild(brand);
    nav.appendChild(menu);

    burger.addEventListener("click", function () {
      var open = burger.classList.toggle("is-active");
      menu.classList.toggle("is-active", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  } catch (e) {
    // Never break the host page; it just renders without the header.
  }
})();
