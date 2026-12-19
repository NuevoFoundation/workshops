/*
 * workshop-explorer.js — homepage workshop grid: search, chip filters, group-by.
 *
 * Behavior:
 *  - Multi-select chips within a dimension → OR; across dimensions → AND.
 *  - Search matches title and description text or a localized category label.
 *  - Group-by shows a card under each matching heading.
 *  - State is reflected to location.hash so URL sharing restores selections.
 *  - No framework, no new runtime deps.
 */
(function () {
  "use strict";

  var explorer = document.querySelector(".workshop-explorer[data-interactive='true']");
  var filters = document.querySelector(".workshop-explorer-filters");
  if (!explorer || !filters) return;

  var catalog = explorer.querySelector(".children");
  var cards = Array.prototype.slice.call(
    explorer.querySelectorAll(".workshop-button")
  );
  if (cards.length === 0) return;

  var searchInput = filters.querySelector(".we-search-input");
  var clearBtn = filters.querySelector("#we-clear");
  var groupSelect = filters.querySelector("#we-groupby");
  var resultCountEl = filters.querySelector(".we-result-count");
  var emptyEl = explorer.querySelector(".workshop-explorer-empty");
  var chipGroups = Array.prototype.slice.call(
    filters.querySelectorAll(".we-chip-group")
  );
  var categoryLabels = new Map();
  cards.forEach(function (card) {
    var labels = [];
    ["difficulties", "language", "topics"].forEach(function (dim) {
      tokens(card.getAttribute("data-" + dim)).forEach(function (key) {
        labels.push(labelForGroupKey(dim, key).toLowerCase());
      });
    });
    categoryLabels.set(card, labels);
  });

  // State: { difficulties: Set, prereq: Set, language: Set, topics: Set, q: string, group: string }
  var state = {
    difficulties: new Set(),
    prereq: new Set(),
    language: new Set(),
    topics: new Set(),
    q: "",
    group: "none",
  };

  // Group-by containers are created lazily and removed when not grouping.
  var groupContainer = null;

  function parseHash() {
    if (!location.hash || location.hash.length < 2) return;
    var raw = location.hash.slice(1);
    try {
      raw.split("&").forEach(function (pair) {
        var eq = pair.indexOf("=");
        if (eq < 0) return;
        var k = decodeURIComponent(pair.slice(0, eq));
        var v = decodeURIComponent(pair.slice(eq + 1));
        if (k === "q") state.q = v;
        else if (k === "group") state.group = v || "none";
        else if (state[k] instanceof Set && v) {
          v.split(",").forEach(function (t) {
            if (t) state[k].add(t);
          });
        }
      });
    } catch (_e) {
      /* ignore malformed hashes */
    }
  }

  function writeHash() {
    var parts = [];
    ["difficulties", "prereq", "language", "topics"].forEach(function (dim) {
      if (state[dim].size) {
        parts.push(
          encodeURIComponent(dim) +
            "=" +
            encodeURIComponent(Array.from(state[dim]).join(","))
        );
      }
    });
    if (state.q) parts.push("q=" + encodeURIComponent(state.q));
    if (state.group && state.group !== "none") {
      parts.push("group=" + encodeURIComponent(state.group));
    }
    var next = parts.length ? "#" + parts.join("&") : "";
    if (next !== location.hash) {
      // Avoid adding history entries for every keystroke.
      history.replaceState(null, "", location.pathname + location.search + next);
    }
  }

  function syncControlsFromState() {
    searchInput.value = state.q;
    groupSelect.value = state.group;
    chipGroups.forEach(function (group) {
      var dim = group.getAttribute("data-dimension");
      var selected = state[dim];
      Array.prototype.forEach.call(
        group.querySelectorAll(".we-chip"),
        function (chip) {
          var v = chip.getAttribute("data-value");
          var on = selected.has(v);
          chip.setAttribute("aria-pressed", on ? "true" : "false");
          chip.classList.toggle("is-active", on);
        }
      );
    });
    updateActiveCount();
  }

  function updateActiveCount() {
    var badge = filters.querySelector(".we-active-count");
    if (!badge) return;
    var n =
      state.difficulties.size +
      state.prereq.size +
      state.language.size +
      state.topics.size +
      (state.q ? 1 : 0) +
      (state.group && state.group !== "none" ? 1 : 0);
    if (n > 0) {
      badge.textContent = String(n);
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  function tokens(attr) {
    if (!attr) return [];
    return attr.split(/\s+/).filter(Boolean);
  }

  function cardMatches(card) {
    // Never surface hidden workshops in interactive mode either.
    if (card.getAttribute("data-hidden") === "true") return false;

    if (state.q) {
      var q = state.q.toLowerCase();
      var title = (card.getAttribute("data-title") || "").toLowerCase();
      var desc = (card.getAttribute("data-description") || "").toLowerCase();
      if (title.indexOf(q) === -1 && desc.indexOf(q) === -1 &&
          categoryLabels.get(card).indexOf(q) === -1) return false;
    }
    // difficulties: set of tokens, OR within dimension.
    if (state.difficulties.size) {
      var dtoks = tokens(card.getAttribute("data-difficulties"));
      var ok = false;
      for (var i = 0; i < dtoks.length; i++) {
        if (state.difficulties.has(dtoks[i])) { ok = true; break; }
      }
      if (!ok) return false;
    }
    if (state.prereq.size) {
      var prereq = card.getAttribute("data-prereq") || "";
      if (!state.prereq.has(prereq)) return false;
    }
    if (state.language.size) {
      var lang = card.getAttribute("data-language") || "";
      if (!state.language.has(lang)) return false;
    }
    if (state.topics.size) {
      var ttoks = tokens(card.getAttribute("data-topics"));
      var ok2 = false;
      for (var j = 0; j < ttoks.length; j++) {
        if (state.topics.has(ttoks[j])) { ok2 = true; break; }
      }
      if (!ok2) return false;
    }
    return true;
  }

  function getGroupBuckets(dim, visibleCards) {
    var buckets = Object.create(null);
    visibleCards.forEach(function (card) {
      var keys;
      if (dim === "language") {
        keys = [card.getAttribute("data-language") || "unspecified"];
      } else {
        keys = tokens(card.getAttribute("data-" + dim));
        if (keys.length === 0) keys = ["unspecified"];
      }
      keys.forEach(function (k) {
        (buckets[k] = buckets[k] || []).push(card);
      });
    });
    return buckets;
  }

  function labelForGroupKey(dim, key) {
    // i18n labels are rendered server-side on chips; mirror them client-side
    // by reading the button text for that value.
    var chipGroup = filters.querySelector(
      ".we-chip-group[data-dimension='" + dim + "']"
    );
    if (chipGroup) {
      if (key === "unspecified" && dim === "prereq") {
        return chipGroup.getAttribute("data-unspecified-label");
      }
      var chip = chipGroup.querySelector(".we-chip[data-value='" + CSS.escape(key) + "']");
      if (chip) return chip.textContent.trim();
    }
    return key;
  }

  function render() {
    if (groupContainer) {
      cards.forEach(function (card) { catalog.appendChild(card); });
      groupContainer.remove();
      groupContainer = null;
    }

    var visibleCount = 0;
    var visibleCards = [];
    cards.forEach(function (card) {
      var visible = cardMatches(card);
      card.style.display = visible ? "" : "none";
      if (visible) {
        visibleCount++;
        visibleCards.push(card);
      }
    });

    // Grouping — rebuild container.
    if (state.group && state.group !== "none" && visibleCount > 0) {
      var ul = catalog;
      if (ul) {
        groupContainer = document.createElement("div");
        groupContainer.className = "workshop-explorer-groups";
        var buckets = getGroupBuckets(state.group, visibleCards);
        // Preserve taxonomy declaration order where possible.
        var chipGroup = filters.querySelector(
          ".we-chip-group[data-dimension='" + state.group + "']"
        );
        var order = chipGroup
          ? Array.prototype.map.call(
              chipGroup.querySelectorAll(".we-chip"),
              function (c) { return c.getAttribute("data-value"); }
            )
          : Object.keys(buckets);
        Object.keys(buckets).forEach(function (k) {
          if (order.indexOf(k) === -1) order.push(k);
        });
        order.forEach(function (key) {
          if (!buckets[key]) return;
          var section = document.createElement("section");
          section.className = "workshop-explorer-group";
          var h = document.createElement("h3");
          h.className = "workshop-explorer-group-title";
          h.textContent = labelForGroupKey(state.group, key);
          section.appendChild(h);
          var groupUl = document.createElement("ul");
          groupUl.className = "children children-card";
          buckets[key].forEach(function (card) {
            // A card can belong to more than one topic or difficulty.
            groupUl.appendChild(card.parentNode === ul ? card : card.cloneNode(true));
          });
          section.appendChild(groupUl);
          groupContainer.appendChild(section);
        });
        ul.parentNode.insertBefore(groupContainer, ul.nextSibling);
        ul.style.display = "none";
      }
    } else {
      if (catalog) catalog.style.display = "";
    }

    if (emptyEl) emptyEl.hidden = visibleCount > 0;
    if (resultCountEl) {
      var tmpl = resultCountEl.getAttribute("data-template") ||
        (window.WORKSHOP_EXPLORER_I18N && window.WORKSHOP_EXPLORER_I18N.count) ||
        "{n} workshops";
      resultCountEl.textContent = tmpl.replace("{n}", visibleCount);
    }

    updateActiveCount();
    writeHash();
  }

  // Wire events.
  chipGroups.forEach(function (group) {
    var dim = group.getAttribute("data-dimension");
    group.addEventListener("click", function (ev) {
      var chip = ev.target.closest(".we-chip");
      if (!chip) return;
      var v = chip.getAttribute("data-value");
      var set = state[dim];
      if (set.has(v)) set.delete(v);
      else set.add(v);
      syncControlsFromState();
      render();
    });
  });

  var searchDebounce = null;
  searchInput.addEventListener("input", function () {
    clearTimeout(searchDebounce);
    state.q = searchInput.value.trim();
    searchDebounce = setTimeout(render, 120);
  });

  groupSelect.addEventListener("change", function () {
    state.group = groupSelect.value;
    render();
  });

  clearBtn.addEventListener("click", function () {
    state.difficulties.clear();
    state.prereq.clear();
    state.language.clear();
    state.topics.clear();
    state.q = "";
    state.group = "none";
    syncControlsFromState();
    render();
  });

  // Init.
  parseHash();
  syncControlsFromState();
  render();

  // Collapsible filter body.
  (function setupToggle() {
    var toggle = filters.querySelector("#we-toggle");
    var body = filters.querySelector("#we-body");
    if (!toggle || !body) return;
    var STORAGE_KEY = "workshopExplorer.collapsed";
    function setCollapsed(collapsed, persist) {
      filters.classList.toggle("is-collapsed", collapsed);
      toggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
      body.hidden = collapsed;
      if (persist) {
        try {
          localStorage.setItem(STORAGE_KEY, collapsed ? "1" : "0");
        } catch (_e) { /* ignore */ }
      }
    }
    var initialCollapsed = true;
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "0") initialCollapsed = false;
      else if (stored === "1") initialCollapsed = true;
    } catch (_e) { /* ignore */ }
    setCollapsed(initialCollapsed, false);
    toggle.addEventListener("click", function () {
      var nowCollapsed = toggle.getAttribute("aria-expanded") === "true";
      setCollapsed(nowCollapsed, true);
    });
  })();
})();
