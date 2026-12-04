/* Past paper archive + candidate recall recorder */
(function () {
  "use strict";
  function qs(sel) { return document.querySelector(sel); }
  function qsa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function esc(s) { return JRE.escape(s); }

  function renderArchive() {
    var box = qs("[data-mock-archive]");
    if (!box) return;
    var sets = (JRE.data && JRE.data.mockSets) || [];
    box.innerHTML = sets.map(function (s) {
      var en = JRE.getEnglishTask(s.en);
      var zh = JRE.getChinesePrompt(s.zh);
      return '<a class="card card--link" href="mock.html?set=' + s.id + '" style="text-decoration:none;color:inherit">' +
        '<div class="row row--between" style="margin-bottom:8px"><span class="badge badge--accent">' + esc(s.code) + '</span><span class="tag">' + esc(s.tag) + '</span></div>' +
        '<h3 class="card-title">' + esc(s.title) + '</h3>' +
        '<p class="small muted" style="margin-bottom:10px">' + esc(s.subtitle) + '</p>' +
        '<div class="small" style="color:var(--ink-2)"><b>EN</b> ' + esc(en ? en.title : "—") + '<br><b>中</b> ' + esc(zh ? zh.title : "—") + "</div>" +
        '<span class="link-arrow" style="margin-top:14px">用此套開考 <svg class="ic"><use href="#i-arrowRight"></use></svg></span></a>';
    }).join("");
  }

  function recalls() {
    if (!JRE.state.notes.recalls) JRE.state.notes.recalls = [];
    return JRE.state.notes.recalls;
  }

  function renderRecalls() {
    var box = qs("[data-recall-list]");
    if (!box) return;
    var list = recalls().slice().reverse();
    if (!list.length) {
      box.innerHTML = '<p class="small muted">未有記錄。第一次記錄可以由你開始。</p>';
      return;
    }
    box.innerHTML = list.map(function (r) {
      return '<div style="padding:10px 0;border-bottom:1px solid var(--line)">' +
        '<div class="row row--between"><span class="chip chip--gold">' + esc(r.year) + " · " + esc(r.paper) + '</span><button class="bookmark-btn" data-delete-recall="' + esc(r.id) + '" aria-label="刪除">刪除</button></div>' +
        '<b style="display:block;font-size:13px;margin-top:5px">' + esc(r.topic) + "</b>" +
        (r.detail ? '<p class="small muted" style="margin:3px 0 0">' + esc(r.detail) + "</p>" : "") +
        "</div>";
    }).join("");
  }

  function addRecall() {
    var year = qs("#recallYear");
    var paper = qs("#recallPaper");
    var topic = qs("#recallTopic");
    var detail = qs("#recallDetail");
    if (!year || !topic) return;
    if (!year.value.trim() || !topic.value.trim()) {
      JRE.toast("請填年份及主題。", "warn");
      return;
    }
    recalls().push({
      id: "recall-" + Date.now(),
      year: year.value.trim(),
      paper: paper ? paper.value : "未註明",
      topic: topic.value.trim(),
      detail: detail ? detail.value.trim() : "",
      createdAt: new Date().toISOString()
    });
    JRE.save();
    JRE.log(3, "新增考生回憶");
    year.value = "";
    topic.value = "";
    if (detail) detail.value = "";
    renderRecalls();
    var status = qs("[data-recall-status]");
    if (status) {
      status.textContent = "已儲存";
      setTimeout(function () { status.textContent = ""; }, 2000);
    }
    JRE.toast("已儲存回憶記錄");
  }

  function exportRecalls() {
    var data = recalls();
    if (!data.length) { JRE.toast("未有記錄可匯出。", "warn"); return; }
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "jre-recalled-topics.json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    JRE.toast("已匯出回憶記錄");
  }

  function init() {
    renderArchive();
    renderRecalls();
    var add = qs("[data-add-recall]");
    if (add) add.addEventListener("click", addRecall);
    var exp = qs("[data-export-recalls]");
    if (exp) exp.addEventListener("click", exportRecalls);
    document.addEventListener("click", function (e) {
      var del = e.target.closest("[data-delete-recall]");
      if (del) {
        if (!window.confirm("刪除這條記錄？")) return;
        var id = del.getAttribute("data-delete-recall");
        JRE.state.notes.recalls = recalls().filter(function (r) { return r.id !== id; });
        JRE.save();
        renderRecalls();
        JRE.toast("已刪除");
      }
    });
  }

  document.addEventListener("jre:ready", init);
})();
