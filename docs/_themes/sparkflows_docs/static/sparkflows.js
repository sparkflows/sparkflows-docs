/* Sparkflows docs theme: colour mode, navigation, code blocks, scrollspy and modal search. */
(function () {
  "use strict";

  var root = document.documentElement;
  var STORE = "sf-theme";

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) {
      return null;
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var ICON_COPY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  var ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
  var ICON_CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

  /* ---------- Colour mode ---------- */
  function initTheme() {
    var media = window.matchMedia("(prefers-color-scheme: dark)");
    var listener = function (e) {
      if (!store(STORE)) root.dataset.theme = e.matches ? "dark" : "light";
    };
    if (media.addEventListener) media.addEventListener("change", listener);
    document.querySelectorAll(".sf-theme-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        store(STORE, next);
      });
    });
  }

  /* ---------- Sidebar: sections, chevrons, drawer ---------- */
  function isPlainClick(e) {
    return !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);
  }

  function rememberPlace(tab, section) {
    try { sessionStorage.setItem("sf-from", tab + " " + section); } catch (e) {}
  }

  function addChevrons(root) {
    root.querySelectorAll("li").forEach(function (li) {
      var sub = li.querySelector(":scope > ul");
      var link = li.querySelector(":scope > a");
      if (!sub || !link) return;
      var isCurrent = li.classList.contains("current");
      li.classList.add("sf-has-children");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sf-chevron";
      btn.setAttribute("aria-label", "Toggle " + link.textContent.trim());
      btn.setAttribute("aria-expanded", String(isCurrent));
      btn.innerHTML = ICON_CHEVRON;
      function toggle(e) {
        e.preventDefault();
        var on = li.classList.toggle(isCurrent ? "sf-closed" : "sf-open");
        btn.setAttribute("aria-expanded", String(on !== isCurrent));
      }
      btn.addEventListener("click", toggle);
      link.addEventListener("click", function (e) {
        if (isPlainClick(e) && link.href.split("#")[0] === location.href.split("#")[0]) toggle(e);
      });
      link.after(btn);
    });
  }

  function initSection(group) {
    var title = group.querySelector(".sf-group-title");
    var loading = null;
    if (!title.querySelector(".sf-group-arrow")) return;

    function load() {
      if (group.querySelector(".sf-group-items")) return Promise.resolve();
      loading = loading || fetch(title.href).then(function (res) {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      }).then(function (html) {
        var page = new DOMParser().parseFromString(html, "text/html");
        var items = page.querySelector(".sf-group.active > .sf-group-items");
        items.querySelectorAll("a").forEach(function (a) {
          a.href = new URL(a.getAttribute("href"), title.href).href.replace(/#$/, "");
        });
        items.querySelectorAll(".current").forEach(function (el) { el.classList.remove("current"); });
        addChevrons(items);
        group.appendChild(items);
      });
      return loading;
    }

    title.setAttribute("aria-expanded", String(group.classList.contains("sf-open")));
    title.addEventListener("pointerenter", function () { load().catch(function () {}); });
    title.addEventListener("click", function (e) {
      if (!isPlainClick(e)) return;
      e.preventDefault();
      var open = group.classList.toggle("sf-open");
      title.setAttribute("aria-expanded", String(open));
      if (open) load().catch(function () { location.href = title.href; });
    });
  }

  function initSidebar() {
    var nav = document.querySelector(".sf-nav");
    if (nav) {
      rememberPlace(nav.dataset.tab, nav.dataset.section);
      window.addEventListener("pageshow", function () { rememberPlace(nav.dataset.tab, nav.dataset.section); });
      nav.addEventListener("click", function (e) {
        var link = e.target.closest(".sf-group-items a");
        if (link) rememberPlace(nav.dataset.tab, link.closest(".sf-group").dataset.section);
      });
      addChevrons(nav);
      nav.querySelectorAll(".sf-group").forEach(initSection);
      var current = nav.querySelector("a.current");
      var sidebar = document.querySelector(".sf-sidebar");
      if (current && sidebar && window.innerWidth >= 1024) {
        var top = current.getBoundingClientRect().top - sidebar.getBoundingClientRect().top;
        if (top > sidebar.clientHeight - 80) sidebar.scrollTop = top - sidebar.clientHeight / 3;
      }
    }

    document.querySelectorAll(".sf-tabs-inner, .sf-sidebar-tabs").forEach(function (tabs) {
      Array.prototype.forEach.call(tabs.children, function (tab, i) {
        tab.addEventListener("click", function (e) {
          if (!isPlainClick(e)) return;
          rememberPlace(i, "");
          if (tab.getAttribute("href") === "#" && !tab.classList.contains("active")) {
            e.preventDefault();
            location.reload();
          }
        });
      });
    });

    var body = document.body;
    var menuBtn = document.querySelector(".sf-menu-btn");
    function setDrawer(open) {
      body.classList.toggle("sf-drawer-open", open);
      if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
    }
    if (menuBtn) menuBtn.addEventListener("click", function () { setDrawer(!body.classList.contains("sf-drawer-open")); });
    document.querySelectorAll("[data-sf-drawer-close]").forEach(function (el) {
      el.addEventListener("click", function () { setDrawer(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && body.classList.contains("sf-drawer-open")) setDrawer(false);
    });
  }

  /* ---------- Code blocks: header with language and copy button ---------- */
  var LANG_NAMES = {
    python: "Python", python3: "Python", py: "Python", pycon: "Python", bash: "Bash", sh: "Shell", shell: "Shell",
    console: "Terminal", shell_session: "Terminal", powershell: "PowerShell", json: "JSON", yaml: "YAML", yml: "YAML",
    sql: "SQL", java: "Java", scala: "Scala", javascript: "JavaScript", js: "JavaScript", typescript: "TypeScript",
    html: "HTML", xml: "XML", ini: "INI", properties: "Properties", text: "Text", none: "Text", default: "Code",
    r: "R", dockerfile: "Dockerfile", docker: "Dockerfile", toml: "TOML", http: "HTTP", go: "Go", csharp: "C#"
  };

  function codeText(pre) {
    var clone = pre.cloneNode(true);
    clone.querySelectorAll(".linenos, .gp, .go").forEach(function (n) { n.remove(); });
    return clone.textContent.replace(/\n$/, "");
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove();
      resolve();
    });
  }

  function initCode() {
    document.querySelectorAll('.sf-article div[class*="highlight-"]').forEach(function (block) {
      var pre = block.querySelector("pre");
      if (!pre || block.querySelector(".sf-code-head")) return;
      var m = block.className.match(/highlight-([\w+#.-]+)/);
      var lang = m ? m[1].toLowerCase() : "default";
      var label = LANG_NAMES[lang] || lang.charAt(0).toUpperCase() + lang.slice(1);
      var wrapper = block.closest(".literal-block-wrapper");
      var caption = wrapper && wrapper.querySelector(".code-block-caption .caption-text");
      if (caption) label = caption.textContent.trim();

      var head = document.createElement("div");
      head.className = "sf-code-head";
      head.innerHTML = '<span class="sf-code-lang"></span><button type="button" class="sf-copy" aria-label="Copy code">' + ICON_COPY + "<span>Copy</span></button>";
      head.querySelector(".sf-code-lang").textContent = label;
      var btn = head.querySelector(".sf-copy");
      btn.addEventListener("click", function () {
        copy(codeText(pre)).then(function () {
          btn.classList.add("copied");
          btn.innerHTML = ICON_CHECK + "<span>Copied</span>";
          setTimeout(function () {
            btn.classList.remove("copied");
            btn.innerHTML = ICON_COPY + "<span>Copy</span>";
          }, 1600);
        });
      });
      block.insertBefore(head, block.firstChild);
    });
  }

  /* ---------- Tables: rounded wrapper that scrolls horizontally ---------- */
  function initTables() {
    document.querySelectorAll(".sf-article table.docutils").forEach(function (table) {
      if (table.closest(".sf-table-wrap")) return;
      var wrap = document.createElement("div");
      wrap.className = "sf-table-wrap";
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
      table.classList.add("sf-wrapped");
    });
  }

  /* ---------- Images: open in a viewer with a close button ---------- */
  function initImageViewer() {
    var images = Array.prototype.filter.call(document.querySelectorAll(".sf-article img"), function (img) {
      var link = img.closest("a");
      return !img.closest(".sd-card, .tutorial-card, .tool-hero") && (!link || link.classList.contains("image-reference"));
    });
    if (!images.length) return;

    var viewer = document.createElement("div");
    viewer.className = "sf-viewer";
    viewer.hidden = true;
    viewer.setAttribute("role", "dialog");
    viewer.setAttribute("aria-modal", "true");
    viewer.setAttribute("aria-label", "Image");
    viewer.innerHTML = '<button type="button" class="sf-viewer-close">' + ICON_CLOSE + "<span>Close</span></button>" +
      '<div class="sf-viewer-stage"><img alt=""></div>';
    document.body.appendChild(viewer);
    var full = viewer.querySelector("img");
    var stage = viewer.querySelector(".sf-viewer-stage");
    var closeBtn = viewer.querySelector(".sf-viewer-close");
    var opener = null;

    function open(img, trigger) {
      opener = trigger;
      full.src = img.currentSrc || img.src;
      full.alt = img.alt;
      viewer.classList.remove("zoomed");
      viewer.hidden = false;
      document.body.classList.add("sf-viewer-open");
      closeBtn.focus();
    }

    function close() {
      viewer.hidden = true;
      full.removeAttribute("src");
      document.body.classList.remove("sf-viewer-open");
      if (opener) opener.focus({ preventScroll: true });
    }

    images.forEach(function (img) {
      var link = img.closest("a");
      var trigger = link || img;
      img.classList.add("sf-zoomable");
      if (!link) {
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        img.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img, img); }
        });
      }
      trigger.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        open(img, trigger);
      });
    });

    closeBtn.addEventListener("click", close);
    stage.addEventListener("click", function (e) {
      if (e.target !== full) close();
      else viewer.classList.toggle("zoomed");
    });
    document.addEventListener("keydown", function (e) {
      if (viewer.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); }
    });
  }

  /* ---------- On this page: scrollspy ---------- */
  function initScrollspy() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".sf-toc-nav a[href^='#']"))
      .filter(function (a) { return a.getAttribute("href").length > 1; });
    if (!links.length) return;
    var targets = links.map(function (a) {
      return document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
    });
    var ticking = false;
    function update() {
      ticking = false;
      // A section becomes current once its heading is in the top fifth of the visible area.
      var offset = (parseInt(getComputedStyle(root).scrollPaddingTop, 10) || 120) + window.innerHeight * 0.2;
      var active = 0;
      for (var i = 0; i < targets.length; i++) {
        if (targets[i] && targets[i].getBoundingClientRect().top <= offset) active = i;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) active = targets.length - 1;
      links.forEach(function (a, i) { a.classList.toggle("active", i === active); });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- Feedback (UI only) ---------- */
  function initFeedback() {
    document.querySelectorAll("[data-sf-feedback]").forEach(function (box) {
      box.querySelectorAll("[data-vote]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          box.querySelectorAll("[data-vote]").forEach(function (b) { b.classList.toggle("selected", b === btn); });
          box.querySelector(".sf-feedback-thanks").hidden = false;
          box.querySelector(".sf-feedback-q").hidden = true;
        });
      });
    });
  }

  /* ---------- Modal search over Sphinx's searchindex.js ---------- */
  var search = {
    index: null,
    loading: null,
    items: [],
    active: 0,
    keys: null
  };

  function contentRoot() {
    return root.dataset.content_root || (window.DOCUMENTATION_OPTIONS && DOCUMENTATION_OPTIONS.URL_ROOT) || "./";
  }

  function loadIndex() {
    if (search.index) return Promise.resolve(search.index);
    if (search.loading) return search.loading;
    search.loading = new Promise(function (resolve) {
      // The Sphinx search page defines Search (searchtools.js) and loads the index itself.
      if (window.Search && window.Search._index) return resolve(window.Search._index);
      if (window.Search && window.Search.setIndex && document.querySelector("script[src*='searchindex.js']")) {
        var poll = setInterval(function () {
          if (window.Search._index) { clearInterval(poll); resolve(window.Search._index); }
        }, 100);
        return;
      }
      window.Search = window.Search || {};
      window.Search.setIndex = function (idx) { window.Search._index = idx; resolve(idx); };
      var s = document.createElement("script");
      s.src = contentRoot() + "searchindex.js";
      s.defer = true;
      document.head.appendChild(s);
    }).then(function (idx) {
      search.index = idx;
      search.keys = { terms: Object.keys(idx.terms || {}), titleterms: Object.keys(idx.titleterms || {}) };
      return idx;
    });
    return search.loading;
  }

  function docsFor(entry) {
    return entry === undefined ? [] : Array.isArray(entry) ? entry : [entry];
  }

  function matchKeys(keys, word) {
    var out = [];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (k === word) out.push([k, 3]);
      else if (k.length > 1 && k.indexOf(word) === 0) out.push([k, 2]);
      else if (k.length >= 4 && word.indexOf(k) === 0) out.push([k, 2]);
    }
    return out;
  }

  function runSearch(query) {
    var idx = search.index;
    var q = query.trim().toLowerCase();
    var words = q.split(/[^\p{L}\p{N}_]+/u).filter(function (w) { return w.length > 0; });
    if (!words.length) return [];

    var total = null;
    words.forEach(function (word) {
      var scores = {};
      matchKeys(search.keys.titleterms, word).forEach(function (m) {
        docsFor(idx.titleterms[m[0]]).forEach(function (d) { scores[d] = Math.max(scores[d] || 0, 12 * m[1]); });
      });
      matchKeys(search.keys.terms, word).forEach(function (m) {
        docsFor(idx.terms[m[0]]).forEach(function (d) { scores[d] = Math.max(scores[d] || 0, 2 * m[1]); });
      });
      if (total === null) {
        total = scores;
      } else {
        var next = {};
        Object.keys(total).forEach(function (d) { if (scores[d]) next[d] = total[d] + scores[d]; });
        total = next;
      }
    });
    total = total || {};

    // Section titles that contain the whole query or every word.
    var sections = {};
    var all = idx.alltitles || {};
    Object.keys(all).forEach(function (title) {
      var lower = title.toLowerCase();
      var hit = lower.indexOf(q) !== -1 || words.every(function (w) { return lower.indexOf(w) !== -1; });
      if (!hit) return;
      all[title].forEach(function (pair) {
        var d = pair[0], anchor = pair[1];
        if (!anchor) return;
        (sections[d] = sections[d] || []).push({ title: title, anchor: anchor });
        total[d] = (total[d] || 0) + (lower.indexOf(q) === 0 ? 30 : 15);
      });
    });

    Object.keys(total).forEach(function (d) {
      var t = (idx.titles[d] || "").toLowerCase();
      if (t === q) total[d] += 200;
      else if (t.indexOf(q) === 0) total[d] += 90;
      else if (t.indexOf(q) !== -1) total[d] += 50;
      var titleWords = t.split(/[^\p{L}\p{N}_]+/u);
      words.forEach(function (w) { if (titleWords.indexOf(w) !== -1) total[d] += 25; });
    });

    return Object.keys(total)
      .sort(function (a, b) { return total[b] - total[a]; })
      .slice(0, 10)
      .map(function (d) {
        return { doc: +d, sections: (sections[d] || []).slice(0, 3) };
      });
  }

  function highlight(text, query) {
    var safe = escapeHtml(text);
    var words = query.trim().split(/\s+/).filter(Boolean).map(function (w) {
      return w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    });
    if (!words.length) return safe;
    return safe.replace(new RegExp("(" + words.join("|") + ")", "gi"), "<mark>$1</mark>");
  }

  function crumb(docname) {
    var parts = docname.split("/");
    parts.pop();
    if (parts[parts.length - 1] === "index") parts.pop();
    return parts.map(function (p) {
      return p.replace(/[-_]/g, " ").replace(/\b\w/g, function (c) { return c.toUpperCase(); });
    }).join(" › ");
  }

  function renderResults(query) {
    var box = document.getElementById("sf-search-results");
    var idx = search.index;
    search.items = [];
    search.active = 0;
    if (!query.trim()) {
      box.innerHTML = '<div class="sf-search-empty">Type to search the documentation</div>';
      return;
    }
    var results = runSearch(query);
    if (!results.length) {
      box.innerHTML = '<div class="sf-search-empty">No results for “' + escapeHtml(query) + "”</div>";
      return;
    }
    var suffix = (window.DOCUMENTATION_OPTIONS && DOCUMENTATION_OPTIONS.LINK_SUFFIX) || ".html";
    var base = contentRoot();
    var html = "";
    results.forEach(function (r) {
      var docname = idx.docnames[r.doc];
      var url = base + (docname === "index" ? "index" : docname) + suffix;
      var path = crumb(docname);
      html += '<div class="sf-search-group">';
      html += '<a class="sf-search-item" role="option" href="' + escapeHtml(url) + '"><span class="t">' +
        highlight(idx.titles[r.doc] || docname, query) + "</span>" + (path ? '<span class="p">' + escapeHtml(path) + "</span>" : "") + "</a>";
      r.sections.forEach(function (s) {
        html += '<a class="sf-search-item sub" role="option" href="' + escapeHtml(url + "#" + s.anchor) + '"><span class="t">' +
          highlight(s.title, query) + "</span></a>";
      });
      html += "</div>";
    });
    box.innerHTML = html;
    search.items = Array.prototype.slice.call(box.querySelectorAll(".sf-search-item"));
    search.items.forEach(function (el, i) {
      el.addEventListener("mousemove", function () { if (search.active !== i) setActive(i, false); });
    });
    setActive(0, false);
  }

  function setActive(i, scroll) {
    if (!search.items.length) return;
    search.active = (i + search.items.length) % search.items.length;
    search.items.forEach(function (el, j) {
      el.classList.toggle("active", j === search.active);
      el.setAttribute("aria-selected", String(j === search.active));
    });
    if (scroll) search.items[search.active].scrollIntoView({ block: "nearest" });
  }

  function initSearch() {
    var modal = document.getElementById("sf-search");
    var input = document.getElementById("sf-search-input");
    if (!modal || !input) return;
    var lastFocus = null;
    var timer = null;

    function open() {
      if (!modal.hidden) return;
      lastFocus = document.activeElement;
      modal.hidden = false;
      document.body.classList.add("sf-modal-open");
      input.value = "";
      renderResults("");
      setTimeout(function () { input.focus(); }, 0);
      loadIndex().then(function () { if (input.value) renderResults(input.value); });
    }
    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove("sf-modal-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    document.querySelectorAll("[data-sf-search-open]").forEach(function (b) { b.addEventListener("click", open); });
    modal.querySelectorAll("[data-sf-search-close]").forEach(function (b) { b.addEventListener("click", close); });

    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        loadIndex().then(function () { renderResults(input.value); });
      }, 80);
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(search.active + 1, true); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(search.active - 1, true); }
      else if (e.key === "Enter") {
        var el = search.items[search.active];
        if (el) { e.preventDefault(); close(); window.location.href = el.href; }
      }
    });

    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      var typing = tag === "input" || tag === "textarea" || e.target.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        modal.hidden ? open() : close();
      } else if (e.key === "/" && !typing && modal.hidden) {
        e.preventDefault();
        open();
      } else if (e.key === "Escape" && !modal.hidden) {
        close();
      }
    });

    // Show Ctrl K instead of ⌘K off macOS.
    if (!/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) {
      document.querySelectorAll(".sf-search-trigger .sf-kbd").forEach(function (k) { k.textContent = "Ctrl K"; });
    }
  }

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    initTheme();
    initSidebar();
    initCode();
    initTables();
    initImageViewer();
    initScrollspy();
    initFeedback();
    initSearch();
  });
})();
