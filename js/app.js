/* ==========================================================================
   AIVPN.world — Lightweight Vanilla JS Interactions
   Handles: Mobile Nav, Search Modal, Table Filter Pills, Directory Filter
   Zero external libraries · Full file:// compatibility
   ========================================================================== */
(function () {
  "use strict";

  var rootPrefix = document.documentElement.getAttribute("data-root") || "";

  function resolveUrl(relPath) {
    return rootPrefix + relPath;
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

  /* 2. Global Site Search Modal */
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

    var html = matched
      .slice(0, 16)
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
    searchResults.innerHTML = html;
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
  if (searchCloseBtn) {
    searchCloseBtn.addEventListener("click", closeSearch);
  }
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
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeSearch();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    }
  });

  /* 3. Airport Directory Interactive Filter (on /airport/index.html) */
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

  /* 4. Interactive Pill Filter for Tables & Category Sections */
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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
