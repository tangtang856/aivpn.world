/* ==========================================================================
   AIVPN.world — Interactive Airport Side-by-Side Comparison Tool (2–4 Brands)
   Reads strictly from window.AIVPN_DATA.airports (single source of truth).
   ========================================================================== */
(function () {
  "use strict";

  var rootPrefix = document.documentElement.getAttribute("data-root") || "../";
  var selectEl = document.getElementById("compare-add-select");
  var addBtn = document.getElementById("compare-add-btn");
  var resetBtn = document.getElementById("compare-reset-btn");
  var chipsEl = document.getElementById("compare-chips");
  var containerEl = document.getElementById("compare-table-container");
  var statusEl = document.getElementById("compare-status");

  if (!containerEl || !window.AIVPN_DATA || !window.AIVPN_DATA.airports) return;

  var allAirports = window.AIVPN_DATA.airports;
  var byId = {};
  for (var i = 0; i < allAirports.length; i++) {
    byId[allAirports[i].id] = allAirports[i];
  }

  function getInitialSelection() {
    try {
      var params = new URLSearchParams(window.location.search);
      var raw = params.get("brands");
      if (raw) {
        var parsed = raw.split(",").filter(function (id) {
          return Boolean(byId[id]);
        });
        if (parsed.length >= 1) return parsed.slice(0, 4);
      }
    } catch (err) {
      // ignore
    }
    return ["breezenet", "muguang", "feimaoyun"];
  }

  var selectedIds = getInitialSelection();

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSelectOptions() {
    if (!selectEl) return;
    var options = '<option value="">选择要添加的品牌（最多 4 家）...</option>';
    for (var i = 0; i < allAirports.length; i++) {
      var a = allAirports[i];
      var disabled = selectedIds.indexOf(a.id) !== -1 || selectedIds.length >= 4;
      options +=
        '<option value="' +
        esc(a.id) +
        '"' +
        (disabled ? " disabled" : "") +
        ">" +
        esc(a.name) +
        (selectedIds.indexOf(a.id) !== -1 ? "（已选）" : "") +
        "</option>";
    }
    selectEl.innerHTML = options;
  }

  function renderChips() {
    if (!chipsEl) return;
    if (!selectedIds.length) {
      chipsEl.innerHTML = "";
      return;
    }
    chipsEl.innerHTML = selectedIds
      .map(function (id) {
        var a = byId[id];
        return (
          '<span class="compare-chip">' +
          esc(a.name) +
          ' <button type="button" data-remove-id="' +
          esc(id) +
          '" aria-label="移除 ' +
          esc(a.name) +
          '">×</button></span>'
        );
      })
      .join("");

    var removeBtns = chipsEl.querySelectorAll("[data-remove-id]");
    for (var i = 0; i < removeBtns.length; i++) {
      removeBtns[i].addEventListener("click", function () {
        var rid = this.getAttribute("data-remove-id");
        selectedIds = selectedIds.filter(function (x) {
          return x !== rid;
        });
        renderAll();
      });
    }
  }

  function renderTable() {
    if (statusEl) {
      if (selectedIds.length < 2) {
        statusEl.textContent = "请至少选择 2 家机场进行横向对比（最多支持 4 家同屏比较）。";
      } else {
        statusEl.textContent =
          "当前正在横向对比 " + selectedIds.length + " 家机场（数据源自统一资料库，最后核验 2027-12-03）。";
      }
    }

    if (selectedIds.length === 0) {
      containerEl.innerHTML =
        '<div class="empty-state"><strong>当前未选择对比品牌</strong><p>请从上方下拉菜单添加 2–4 家机场，或点击“恢复默认推荐对比”。</p></div>';
      return;
    }

    var list = selectedIds.map(function (id) {
      return byId[id];
    });

    var rows = [
      {
        label: "起步价格与周期",
        render: function (a) {
          return "<strong>¥" + esc(a.startingPrice) + "</strong>（" + esc(a.startingBillingLabel) + "）";
        }
      },
      {
        label: "参考套餐与流量",
        render: function (a) {
          return esc(a.samplePlan);
        }
      },
      {
        label: "每 GB 标称成本",
        render: function (a) {
          if (a.perGB === null) {
            return '<span class="badge badge-neutral">尚未核实</span>';
          }
          return "<strong>¥" + a.perGB.toFixed(3) + " / GB</strong><br><small>" + esc(a.perGBNote) + "</small>";
        }
      },
      {
        label: "线路架构",
        render: function (a) {
          return esc(a.lineType);
        }
      },
      {
        label: "节点地区（参考）",
        render: function (a) {
          return esc(a.regions.join("、"));
        }
      },
      {
        label: "支持协议",
        render: function (a) {
          return esc(a.protocols.join(" / "));
        }
      },
      {
        label: "设备并发限制",
        render: function (a) {
          return esc(a.deviceLimit);
        }
      },
      {
        label: "AI 服务支持",
        render: function (a) {
          return esc(a.aiSupport);
        }
      },
      {
        label: "流媒体支持",
        render: function (a) {
          return esc(a.streamingSupport);
        }
      },
      {
        label: "主要优点",
        render: function (a) {
          return "<ul>" + a.advantages.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
        }
      },
      {
        label: "注意事项 / 缺点",
        render: function (a) {
          return "<ul>" + a.disadvantages.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
        }
      },
      {
        label: "核验状态",
        render: function (a) {
          return '<span class="badge badge-warn">' + esc(a.testStatusLabel) + "</span><br><small>核验：" + esc(a.lastVerified) + "</small>";
        }
      },
      {
        label: "详情与官网入口",
        render: function (a) {
          return (
            '<div style="display:flex;flex-wrap:wrap;gap:0.4rem">' +
            '<a class="btn btn-secondary btn-sm" href="' + rootPrefix + "airport/" + esc(a.slug) + '/index.html">资料卡</a>' +
            '<a class="btn btn-secondary btn-sm" href="' + rootPrefix + "review/" + esc(a.slug) + '/index.html">评测</a>' +
            '<a class="btn btn-primary btn-sm" href="' + esc(a.affiliateUrl) + '" target="_blank" rel="nofollow sponsored noopener noreferrer">直达官网 →</a>' +
            "</div>"
          );
        }
      }
    ];

    var thead =
      "<thead><tr><th>对比维度</th>" +
      list
        .map(function (a) {
          return "<th>" + esc(a.name) + "<br><small style='font-weight:400;color:#64748b'>" + esc(a.shortTagline) + "</small></th>";
        })
        .join("") +
      "</tr></thead>";

    var tbody =
      "<tbody>" +
      rows
        .map(function (row) {
          return (
            "<tr><th>" +
            esc(row.label) +
            "</th>" +
            list
              .map(function (a) {
                return "<td>" + row.render(a) + "</td>";
              })
              .join("") +
            "</tr>"
          );
        })
        .join("") +
      "</tbody>";

    containerEl.innerHTML = '<div class="table-wrap"><table>' + thead + tbody + "</table></div>";
  }

  function renderAll() {
    renderSelectOptions();
    renderChips();
    renderTable();
  }

  if (addBtn && selectEl) {
    addBtn.addEventListener("click", function () {
      var val = selectEl.value;
      if (!val || selectedIds.indexOf(val) !== -1 || selectedIds.length >= 4) return;
      selectedIds.push(val);
      renderAll();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      selectedIds = ["breezenet", "muguang", "feimaoyun"];
      renderAll();
    });
  }

  renderAll();
})();
