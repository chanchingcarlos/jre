/* Resources — weekly policy brief workbench */
(function () {
  "use strict";
  var FIELDS = ["weeklyDate", "weeklyTheme", "weeklyFacts", "weeklyTension", "weeklyStance", "weeklySource"];
  var saveTimer = null;

  function qs(sel) { return document.querySelector(sel); }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ""; }
  function setVal(id, v) { var el = document.getElementById(id); if (el) el.value = v || ""; }
  function esc(s) { return JRE.escape(s); }

  function briefs() {
    if (!JRE.state.notes.weeklyBriefs) JRE.state.notes.weeklyBriefs = [];
    return JRE.state.notes.weeklyBriefs;
  }

  function draft() {
    return {
      weeklyDate: val("weeklyDate"),
      weeklyTheme: val("weeklyTheme"),
      weeklyFacts: val("weeklyFacts"),
      weeklyTension: val("weeklyTension"),
      weeklyStance: val("weeklyStance"),
      weeklySource: val("weeklySource")
    };
  }

  function fill(data) {
    Object.keys(data || {}).forEach(function (k) {
      if (FIELDS.indexOf(k) >= 0) setVal(k, data[k]);
    });
  }

  function saveDraft() {
    JRE.state.notes.weeklyDraft = draft();
    JRE.save();
    var status = qs("[data-weekly-status]");
    if (status) {
      status.textContent = "已自動儲存 " + String(new Date().getHours()).padStart(2, "0") + ":" + String(new Date().getMinutes()).padStart(2, "0");
    }
  }

  function scheduleDraft() {
    clearTimeout(saveTimer);
    var status = qs("[data-weekly-status]");
    if (status) status.textContent = "儲存中…";
    saveTimer = setTimeout(saveDraft, 500);
  }

  function renderList() {
    var box = qs("[data-weekly-list]");
    if (!box) return;
    var list = briefs().slice().reverse();
    if (!list.length) {
      box.innerHTML = '<p class="small muted">未有簡報。完成第一份後會顯示在這裡。</p>';
      return;
    }
    box.innerHTML = list.map(function (b) {
      return '<div style="padding:10px 0;border-bottom:1px solid var(--line)">' +
        '<div class="row row--between"><span class="chip chip--jade">' + esc(b.theme || "未分類") + '</span><span class="tag">' + esc(b.date || "") + "</span></div>" +
        '<b style="display:block;font-size:12.5px;margin-top:5px;line-height:1.45">' + esc((b.stance || b.facts || "").slice(0, 90)) + "…</b>" +
        '<div class="row" style="margin-top:6px;gap:6px"><button class="filter-btn" data-load-weekly="' + esc(b.id) + '">載入</button><button class="filter-btn" data-delete-weekly="' + esc(b.id) + '">刪除</button></div>' +
        "</div>";
    }).join("");
  }

  function saveWeekly() {
    var data = draft();
    if (!data.weeklyTheme || (!data.weeklyFacts && !data.weeklyStance)) {
      JRE.toast("至少填寫議題及一個關鍵事實或立場。", "warn");
      return;
    }
    var record = Object.assign({}, data, {
      id: "weekly-" + Date.now(),
      createdAt: new Date().toISOString()
    });
    briefs().push(record);
    JRE.save();
    JRE.log(15, "每週政策簡報：" + data.weeklyTheme);
    renderList();
    JRE.toast("已儲存每週簡報");
  }

  function exportWeekly() {
    var data = briefs();
    if (!data.length) { JRE.toast("尚未有簡報可匯出。", "warn"); return; }
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "jre-weekly-briefs.json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    JRE.toast("已匯出每週簡報");
  }

  function loadExample() {
    fill({
      weeklyDate: "2026-W46",
      weeklyTheme: "房屋",
      weeklyFacts: "1. 公屋平均輪候時間以年計，短期供應仍然緊張。\n2. 過渡性房屋及簡約公屋可在中期增加供應，但選址及社區配套是瓶頸。\n3. 北部都會區及棕地整合屬中長期土地來源，涉及收地、規劃及基建。",
      weeklyTension: "增加供應 vs 環境及社區承載力；短期紓緩 vs 長期土地規劃；公屋為主 vs 置業階梯。",
      weeklyStance: "我認為應以「短期紓緩 + 中長期供應」雙軌並行，而不是單靠置業貸款。建議一：加快過渡性房屋及簡約公屋的選址及交通配套；建議二：為青年提供可負擔租住單位，並設租金與收入掛鈎。前提是土地及基建時間表必須公開。",
      weeklySource: "立法會房屋事務委員會文件；政府統計處；施政報告房屋章節"
    });
    JRE.toast("已載入示例，可直接修改");
  }

  function clearForm() {
    FIELDS.forEach(function (id) { setVal(id, ""); });
    setVal("weeklyTheme", "房屋");
    JRE.state.notes.weeklyDraft = draft();
    JRE.save();
    var status = qs("[data-weekly-status]");
    if (status) status.textContent = "已清空";
    JRE.toast("已清空表單");
  }

  function init() {
    if (JRE.state.notes.weeklyDraft) fill(JRE.state.notes.weeklyDraft);
    renderList();
    FIELDS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", scheduleDraft);
        el.addEventListener("change", scheduleDraft);
      }
    });
    var save = qs("[data-save-weekly]");
    if (save) save.addEventListener("click", saveWeekly);
    var exp = qs("[data-export-weekly]");
    if (exp) exp.addEventListener("click", exportWeekly);
    var example = qs("[data-example-weekly]");
    if (example) example.addEventListener("click", loadExample);
    var clear = qs("[data-clear-weekly]");
    if (clear) clear.addEventListener("click", clearForm);

    document.addEventListener("click", function (e) {
      var load = e.target.closest("[data-load-weekly]");
      if (load) {
        var id = load.getAttribute("data-load-weekly");
        var item = briefs().filter(function (b) { return b.id === id; })[0];
        if (item) { fill(item); saveDraft(); JRE.toast("已載入簡報"); }
        return;
      }
      var del = e.target.closest("[data-delete-weekly]");
      if (del) {
        if (!window.confirm("刪除這份簡報？")) return;
        var did = del.getAttribute("data-delete-weekly");
        JRE.state.notes.weeklyBriefs = briefs().filter(function (b) { return b.id !== did; });
        JRE.save();
        renderList();
        JRE.toast("已刪除");
      }
    });
  }

  document.addEventListener("jre:ready", init);
})();
