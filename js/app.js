/* ==========================================================================
   AIVPN.world — Lightweight Vanilla JS Interactions (v3.0)
   Handles: Mobile Nav, Command Search, Hero Matcher Widget, Dashboard Tabs,
            Workbench Filter/Search, Directory Filter
   Zero external libraries · Full file:// compatibility
   ========================================================================== */
(function () {
  "use strict";

  var rootPrefix = document.documentElement.getAttribute("data-root") || "";

  function resolveUrl(relPath) {
    return rootPrefix + relPath;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 1. Mobile Navigation Drawer */
  var menuBtn = document.getElementById("mobile-menu-btn");
  var mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.classList.toggle("is-open", !expanded);
    });
  }

  /* 2. Global Command Search Modal */
  var searchOpenBtns = document.querySelectorAll("[data-open-search]");
  var searchModal = document.getElementById("search-modal");
  var searchInput = document.getElementById("site-search-input");
  var searchResults = document.getElementById("site-search-results");
  var searchCloseBtn = document.getElementById("search-close-btn");

  function renderSearch(query) {
    if (!searchResults || !window.AIVPN_DATA) return;
    var q = (query || "").trim().toLowerCase();
    var items = window.AIVPN_DATA.searchIndex || [];
    var matched = q
      ? items.filter(function (item) {
          return (
            item.title.toLowerCase().indexOf(q) !== -1 ||
            item.keywords.toLowerCase().indexOf(q) !== -1 ||
            item.type.toLowerCase().indexOf(q) !== -1
          );
        })
      : items.slice(0, 12);

    if (matched.length === 0) {
      searchResults.innerHTML =
        '<div class="empty-state">未找到匹配 “' +
        escapeHtml(query) +
        '” 的页面，试试搜索：性价比、IEPL、小火箭、微风网络、隐形人、飞V、飞猫云、ChatGPT。</div>';
      return;
    }

    searchResults.innerHTML = matched
      .slice(0, 18)
      .map(function (item) {
        return (
          '<a class="search-result-item" href="' +
          resolveUrl(item.path) +
          '">' +
          '<span class="search-result-title">' +
          escapeHtml(item.title) +
          "</span>" +
          '<span class="search-result-meta">' +
          escapeHtml(item.type) +
          "</span>" +
          "</a>"
        );
      })
      .join("");
  }

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add("is-open");
    searchModal.setAttribute("aria-hidden", "false");
    renderSearch(searchInput ? searchInput.value : "");
    if (searchInput) {
      setTimeout(function () {
        searchInput.focus();
      }, 30);
    }
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.remove("is-open");
    searchModal.setAttribute("aria-hidden", "true");
  }

  for (var i = 0; i < searchOpenBtns.length; i++) {
    searchOpenBtns[i].addEventListener("click", openSearch);
  }
  if (searchCloseBtn) searchCloseBtn.addEventListener("click", closeSearch);
  if (searchModal) {
    searchModal.addEventListener("click", function (e) {
      if (e.target === searchModal) closeSearch();
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearch(searchInput.value);
    });
  }
  var contactModal = document.getElementById("contact-modal");
  var contactCloseBtn = document.getElementById("contact-close-btn");
  var contactOpenBtns = document.querySelectorAll("[data-open-contact]");

  function openContact() {
    if (!contactModal) return;
    if (mobileNav && mobileNav.classList.contains("is-open")) {
      mobileNav.classList.remove("is-open");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }
    contactModal.classList.add("is-open");
    contactModal.setAttribute("aria-hidden", "false");
    if (contactCloseBtn) {
      setTimeout(function () {
        contactCloseBtn.focus();
      }, 30);
    }
  }

  function closeContact() {
    if (!contactModal) return;
    contactModal.classList.remove("is-open");
    contactModal.setAttribute("aria-hidden", "true");
  }

  for (var c = 0; c < contactOpenBtns.length; c++) {
    contactOpenBtns[c].addEventListener("click", openContact);
  }
  if (contactCloseBtn) contactCloseBtn.addEventListener("click", closeContact);
  if (contactModal) {
    contactModal.addEventListener("click", function (e) {
      if (e.target === contactModal) closeContact();
    });
  }

  var copyBtns = document.querySelectorAll("[data-copy-text]");
  for (var cp = 0; cp < copyBtns.length; cp++) {
    copyBtns[cp].addEventListener("click", function () {
      var btn = this;
      var val = btn.getAttribute("data-copy-text") || "";
      if (!val) return;
      var orig = btn.textContent;
      function markCopied() {
        btn.textContent = "已复制 ✓";
        setTimeout(function () {
          btn.textContent = orig;
        }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(markCopied).catch(function () {
          window.prompt("请复制联系方式：", val);
        });
      } else {
        window.prompt("请复制联系方式：", val);
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSearch();
      closeContact();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      closeContact();
      openSearch();
    }
  });

  /* 3. Hero Dual-Brand Instant Duel Simulator */
  var duelSelA = document.getElementById("duel-select-a");
  var duelSelB = document.getElementById("duel-select-b");
  var duelCardA = document.getElementById("duel-card-a");
  var duelCardB = document.getElementById("duel-card-b");
  if (duelSelA && duelSelB && duelCardA && duelCardB && window.AIVPN_DATA && window.AIVPN_DATA.airports) {
    var byIdDuel = {};
    for (var dIdx = 0; dIdx < window.AIVPN_DATA.airports.length; dIdx++) {
      byIdDuel[window.AIVPN_DATA.airports[dIdx].id] = window.AIVPN_DATA.airports[dIdx];
    }
    function renderDuelCard(el, a) {
      if (!a) return;
      el.innerHTML =
        '<h3><a href="' +
        resolveUrl("airport/" + escapeHtml(a.slug) + "/index.html") +
        '" style="color:#ffffff">' +
        escapeHtml(a.name) +
        "</a></h3>" +
        '<div class="duel-stat-row"><span>月付起步</span><strong>¥' +
        escapeHtml(a.startingPrice) +
        "</strong></div>" +
        '<div class="duel-stat-row"><span>每 GB 单价</span><strong>' +
        (a.perGB !== null ? "¥" + a.perGB.toFixed(3) : "-") +
        "</strong></div>" +
        '<div class="duel-stat-row"><span>并发设备</span><strong>' +
        escapeHtml(a.deviceLimit) +
        "</strong></div>" +
        '<div class="duel-stat-row" style="border-bottom:none"><span>支持协议</span><strong>' +
        escapeHtml(a.protocols.join(" / ")) +
        "</strong></div>" +
        '<div style="display:flex;gap:0.4rem;margin-top:0.55rem">' +
        '<a class="btn btn-primary btn-sm" href="' +
        escapeHtml(a.affiliateUrl) +
        '" target="_blank" rel="nofollow sponsored noopener noreferrer" style="flex:1">官网 →</a>' +
        '<a class="btn btn-ghost-dark btn-sm" href="' +
        resolveUrl("review/" + escapeHtml(a.slug) + "/index.html") +
        '">评测</a></div>';
    }
    duelSelA.addEventListener("change", function () {
      renderDuelCard(duelCardA, byIdDuel[duelSelA.value]);
    });
    duelSelB.addEventListener("change", function () {
      renderDuelCard(duelCardB, byIdDuel[duelSelB.value]);
    });
  }

  /* 4. Multi-Tab Dashboard Switcher */
  var tabGroups = document.querySelectorAll("[data-tab-group]");
  for (var tg = 0; tg < tabGroups.length; tg++) {
    (function (group) {
      var btns = group.querySelectorAll("[data-tab-target]");
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener("click", function () {
          var targetId = this.getAttribute("data-tab-target");
          var container = group.parentElement;
          var panels = container ? container.querySelectorAll("[data-tab-panel]") : [];
          for (var x = 0; x < btns.length; x++) {
            btns[x].classList.toggle("is-active", btns[x] === this);
          }
          for (var p = 0; p < panels.length; p++) {
            panels[p].classList.toggle("is-active", panels[p].id === targetId);
          }
        });
      }
    })(tabGroups[tg]);
  }

  /* 5. Airport Directory Interactive Filter (on /airport/index.html) */
  var filterBilling = document.getElementById("filter-billing");
  var filterProtocol = document.getElementById("filter-protocol");
  var filterScenario = document.getElementById("filter-scenario");
  var filterCount = document.getElementById("filter-count");
  var filterCards = document.querySelectorAll("[data-airport-card]");

  function applyDirectoryFilters() {
    if (!filterCards.length) return;
    var b = filterBilling ? filterBilling.value : "all";
    var p = filterProtocol ? filterProtocol.value : "all";
    var s = filterScenario ? filterScenario.value : "all";
    var visible = 0;

    for (var j = 0; j < filterCards.length; j++) {
      var card = filterCards[j];
      var matchB = b === "all" || card.getAttribute("data-billing") === b;
      var matchP = p === "all" || (card.getAttribute("data-protocols") || "").indexOf(p) !== -1;
      var matchS = s === "all" || (card.getAttribute("data-scenarios") || "").indexOf(s) !== -1;
      var show = matchB && matchP && matchS;
      card.style.display = show ? "" : "none";
      if (show) visible++;
    }

    if (filterCount) {
      filterCount.textContent = "当前显示 " + visible + " 家已收录品牌";
    }
  }

  if (filterBilling) filterBilling.addEventListener("change", applyDirectoryFilters);
  if (filterProtocol) filterProtocol.addEventListener("change", applyDirectoryFilters);
  if (filterScenario) filterScenario.addEventListener("change", applyDirectoryFilters);

  /* 6. Interactive Pill Filter for Tables & Category Sections */
  var pillGroups = document.querySelectorAll("[data-pill-group]");
  for (var g = 0; g < pillGroups.length; g++) {
    (function (group) {
      var targetSel = group.getAttribute("data-pill-target");
      var btns = group.querySelectorAll("[data-filter]");
      var items = targetSel ? document.querySelectorAll(targetSel) : [];
      for (var k = 0; k < btns.length; k++) {
        btns[k].addEventListener("click", function () {
          var val = this.getAttribute("data-filter");
          for (var bIdx = 0; bIdx < btns.length; bIdx++) {
            btns[bIdx].classList.toggle("is-active", btns[bIdx] === this);
          }
          for (var rIdx = 0; rIdx < items.length; rIdx++) {
            var item = items[rIdx];
            var tags = (item.getAttribute("data-tags") || "").split(",");
            var show = val === "all" || tags.indexOf(val) !== -1;
            item.style.display = show ? "" : "none";
          }
        });
      }
    })(pillGroups[g]);
  }

  /* 7. Workbench Split Directory (Category Buttons + Live Text Filter) */
  var wbNav = document.querySelector("[data-wb-nav]");
  var wbSearch = document.getElementById("wb-search-input");
  var wbCount = document.getElementById("wb-result-count");
  var wbSections = document.querySelectorAll("[data-wb-sec]");
  if (wbNav && wbSections.length) {
    var wbBtns = wbNav.querySelectorAll("[data-wb-cat]");
    var activeCat = "all";

    function applyWorkbenchFilter() {
      var q = wbSearch ? wbSearch.value.trim().toLowerCase() : "";
      var visibleRows = 0;

      for (var s = 0; s < wbSections.length; s++) {
        var sec = wbSections[s];
        var secCat = sec.getAttribute("data-wb-sec");
        var catMatch = activeCat === "all" || secCat === activeCat;
        var rows = sec.querySelectorAll("[data-wb-item]");
        var secVisible = 0;

        for (var r = 0; r < rows.length; r++) {
          var row = rows[r];
          var txt = row.textContent.toLowerCase();
          var showRow = catMatch && (!q || txt.indexOf(q) !== -1);
          row.style.display = showRow ? "" : "none";
          if (showRow) {
            secVisible++;
            visibleRows++;
          }
        }
        sec.style.display = secVisible > 0 ? "" : "none";
      }

      if (wbCount) {
        wbCount.textContent = "当前匹配 " + visibleRows + " 篇内容";
      }
    }

    for (var wb = 0; wb < wbBtns.length; wb++) {
      wbBtns[wb].addEventListener("click", function () {
        activeCat = this.getAttribute("data-wb-cat") || "all";
        for (var x = 0; x < wbBtns.length; x++) {
          wbBtns[x].classList.toggle("is-active", wbBtns[x] === this);
        }
        applyWorkbenchFilter();
      });
    }
    if (wbSearch) {
      wbSearch.addEventListener("input", applyWorkbenchFilter);
    }
  }
})();
