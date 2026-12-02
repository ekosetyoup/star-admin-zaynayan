/* ============================================================
   ZDS NAVIGATION — MENU BUILDER
   File: js/zds/navigation/menu-builder.js
   Fungsi: Bangun sidebar, kartu menu, tab, breadcrumb, dan cache menu. Persist and restore active dashboard tab.
   ============================================================ */

(function () {
  var KEY = "zds-menu-v2",
    MENU = "/p/menu.html",
    path = location.pathname;

  if (path.indexOf("/p/") === 0) document.body.classList.add("zds-page");

  var gt = document.getElementById("zds-greet"),
    dt = document.getElementById("zds-date"),
    now = new Date(),
    h = now.getHours();

  if (gt)
    gt.textContent =
      h < 4
        ? "Selamat malam"
        : h < 11
          ? "Selamat pagi"
          : h < 15
            ? "Selamat siang"
            : h < 18
              ? "Selamat sore"
              : "Selamat malam";

  if (dt)
    dt.value = now.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  if (path === "/") {
    var dash = document.getElementById("zds-dash");
    if (dash) dash.classList.add("active");
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }

  function rel(a) {
    return new URL(a.getAttribute("href"), location.href).pathname;
  }

  function fetchText(url, n) {
    n = n || 0;

    return fetch(url, { credentials: "same-origin" }).then(function (r) {
      if (r.ok) return r.text();

      if ((r.status === 503 || r.status === 429) && n < 2)
        return new Promise(function (ok) {
          setTimeout(ok, 700 * (n + 1));
        }).then(function () {
          return fetchText(url, n + 1);
        });

      throw new Error(url + " " + r.status);
    });
  }

  function page(url) {
    return fetchText(url).then(function (t) {
      return new DOMParser().parseFromString(t, "text/html");
    });
  }

  function readGroup(a, doc, sec) {
    var g = doc.querySelector(".zds-group");
    if (!g) return null;

    var icon = "mdi-folder",
      col = 4,
      d = g.querySelector(".zds-desc");

    String(g.className)
      .split(/\s+/)
      .forEach(function (c) {
        var m = c.match(/^zds-col-(4|6|12)$/);
        if (/^mdi-/.test(c)) icon = c;
        if (m) col = +m[1];
      });

    return {
      t: a.textContent.trim(),
      u: rel(a),
      sec: sec || "",
      icon: icon,
      col: col,
      d: d ? d.textContent.trim() : "",
      items: [].map.call(g.querySelectorAll(".zds-items li a"), function (x) {
        return { t: x.textContent.trim(), u: rel(x) };
      }),
    };
  }

  function load(cached) {
    return page(MENU).then(function (doc) {
      var failed = false,
        sec = "",
        jobs = [];

      [].forEach.call(
        doc.querySelectorAll(".zds-menu h3, .zds-menu li > a"),
        function (n) {
          if (n.tagName === "H3") sec = n.textContent.trim();
          else jobs.push({ a: n, sec: sec });
        },
      );

      return Promise.all(
        jobs.map(function (j) {
          return page(rel(j.a))
            .then(function (d) {
              return readGroup(j.a, d, j.sec);
            })
            .catch(function () {
              failed = true;

              var old = (cached || []).filter(function (c) {
                return c.u === rel(j.a);
              })[0];

              return old ? Object.assign({}, old, { sec: j.sec }) : null;
            });
        }),
      ).then(function (arr) {
        return { groups: arr.filter(Boolean), failed: failed };
      });
    });
  }

  function sideGroup(g, pre, parent) {
    var id = pre + g.u.replace(/\W+/g, "-");

    var open =
      g.u === path ||
      g.items.some(function (i) {
        return i.u === path;
      });

    function li(t, u) {
      return (
        '<li class="nav-item"><a class="nav-link' +
        (u === path ? " active" : "") +
        '" href="' +
        u +
        '">' +
        esc(t) +
        "</a></li>"
      );
    }

    return (
      '<li class="nav-item zds-dyn"><a class="nav-link" data-bs-toggle="collapse" href="#' +
      id +
      '" aria-expanded="' +
      open +
      '" aria-controls="' +
      id +
      '"><i class="menu-icon mdi ' +
      g.icon +
      '"></i><span class="menu-title">' +
      esc(g.t) +
      '</span><i class="menu-arrow"></i></a>' +
      '<div class="collapse' +
      (open ? " show" : "") +
      '" id="' +
      id +
      '"' +
      (parent ? ' data-bs-parent="' + parent + '"' : "") +
      '><ul class="nav flex-column sub-menu">' +
      li("Ringkasan", g.u) +
      g.items
        .map(function (i) {
          return li(i.t, i.u);
        })
        .join("") +
      "</ul></div></li>"
    );
  }

  function renderSide(groups) {
    var d = document.querySelector("nav.sidebar > ul.nav");
    if (!d) return;

    [].forEach.call(d.querySelectorAll(".zds-dyn"), function (n) {
      n.remove();
    });

    var last = null;

    d.insertAdjacentHTML(
      "beforeend",
      groups
        .map(function (g) {
          var h = "";

          if (g.sec !== last) {
            last = g.sec;

            if (g.sec)
              h =
                '<li class="nav-item nav-category zds-dyn">' +
                esc(g.sec) +
                "</li>";
          }

          return h + sideGroup(g, "dyn-", "");
        })
        .join(""),
    );
  }

  function renderCards(groups, targetId, sectionName) {
    var host = document.getElementById(targetId);
    if (!host) return;

    var selected = groups.filter(function (g) {
      return g.sec === sectionName;
    });

    host.innerHTML = selected
      .map(function (g) {
        return (
          '<div class="col-12' +
          (g.col === 12 ? "" : " col-lg-" + g.col) +
          ' grid-margin stretch-card">' +
          '<div class="card card-rounded zds-card"><div class="card-body">' +
          '<div class="d-flex align-items-center justify-content-between mb-2"><div class="d-flex align-items-center">' +
          '<span class="zds-icon me-3"><i class="mdi ' +
          g.icon +
          '"></i></span>' +
          '<h4 class="card-title card-title-dash mb-0"><a href="' +
          g.u +
          '">' +
          esc(g.t) +
          "</a></h4></div>" +
          '<span class="badge badge-opacity-primary">' +
          g.items.length +
          " platform</span></div>" +
          '<p class="text-muted small mb-3">' +
          esc(g.d) +
          '</p><div class="zds-links">' +
          g.items
            .map(function (i) {
              return (
                '<a class="btn btn-outline-primary btn-sm" href="' +
                i.u +
                '">' +
                esc(i.t) +
                "</a>"
              );
            })
            .join("") +
          "</div></div></div></div>"
        );
      })
      .join("");
  }

  /* ============================================================
       ZDS DASHBOARD — HOME TAB PERSISTENCE
       Storage: sessionStorage
       ============================================================ */

  function initHomeTabs() {
    var root = document.getElementById("zds-home-tabs");
    if (!root || root.getAttribute("data-zds-initialized") === "true") return;

    root.setAttribute("data-zds-initialized", "true");

    var content = document.getElementById("zds-home-tab-content");
    if (!content) return;

    var storageKey = "zds-active-home-tab";

    root.addEventListener("click", function (e) {
      var tab = e.target.closest("[data-zds-tab-target]");
      if (!tab || !root.contains(tab)) return;

      var targetId = tab.getAttribute("data-zds-tab-target");
      var pane = document.getElementById(targetId);

      if (!pane || !content.contains(pane)) return;

      [].forEach.call(
        root.querySelectorAll("[data-zds-tab-target]"),
        function (button) {
          var active = button === tab;

          button.classList.toggle("active", active);
          button.setAttribute("aria-selected", active ? "true" : "false");
          button.setAttribute("tabindex", active ? "0" : "-1");
        },
      );

      [].forEach.call(content.querySelectorAll(".tab-pane"), function (item) {
        var active = item === pane;

        item.classList.toggle("active", active);
        item.hidden = !active;
      });

      try {
        sessionStorage.setItem(storageKey, targetId);
      } catch (e) {
        console.warn("[ZDS Tabs] Tidak dapat menyimpan tab aktif:", e);
      }
    });

    // Pulihkan tab terakhir. Jika belum ada atau tidak valid, gunakan Overview.
    var savedTabId = null;

    try {
      savedTabId = sessionStorage.getItem(storageKey);
    } catch (e) {
      console.warn("[ZDS Tabs] Tidak dapat membaca tab tersimpan:", e);
    }

    var initialTab = null;

    if (savedTabId) {
      initialTab = root.querySelector(
        '[data-zds-tab-target="' + savedTabId + '"]',
      );

      if (
        !initialTab ||
        !document.getElementById(savedTabId) ||
        !content.contains(document.getElementById(savedTabId))
      ) {
        initialTab = null;
      }
    }

    if (!initialTab) {
      initialTab = root.querySelector(
        '[data-zds-tab-target="zds-pane-overview"]',
      );
    }

    if (!initialTab) {
      initialTab = root.querySelector("[data-zds-tab-target]");
    }

    if (initialTab) initialTab.click();
  }

  function crumbs(groups) {
    var host = document.querySelector(".content-wrapper"),
      g,
      it;

    if (path.indexOf("/p/") !== 0 || !host || host.querySelector(".zds-crumb"))
      return;

    groups.some(function (x) {
      it = x.items.filter(function (i) {
        return i.u === path;
      })[0];

      if (x.u === path || it) {
        g = x;
        return true;
      }
    });

    if (!g) return;

    host.insertAdjacentHTML(
      "afterbegin",
      '<nav class="zds-crumb"><a href="/">Dashboard</a> / ' +
        (it
          ? '<a href="' + g.u + '">' + esc(g.t) + "</a> / " + esc(it.t)
          : esc(g.t)) +
        "</nav>",
    );
  }

  function paint(groups) {
    renderSide(groups);
    renderCards(groups, "zds-workspace-cards", "Ruang Kerja");
    renderCards(groups, "zds-settings-cards", "Pengaturan & Akun");
    initHomeTabs();
    crumbs(groups);

    [].forEach.call(document.querySelectorAll(".zds-fallback"), function (n) {
      n.remove();
    });
  }

  var cached = null;

  try {
    cached = JSON.parse(localStorage.getItem(KEY));
  } catch (e) {}

  if (cached && cached.length) paint(cached);

  load(cached)
    .then(function (res) {
      var groups = res.groups;
      if (!groups.length) return;

      var s = JSON.stringify(groups);
      if (JSON.stringify(cached) === s) return;

      if (!res.failed) {
        try {
          localStorage.setItem(KEY, s);
        } catch (e) {}
      }

      paint(groups);
    })
    .catch(function (e) {
      console.warn("[ZDS-Menu]", e);
    });
})();
