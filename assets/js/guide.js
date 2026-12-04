/* Exam guide — time allocator */
(function () {
  "use strict";
  function init() {
    var range = document.getElementById("enMinutes");
    if (!range) return;
    var enLabel = document.querySelector("[data-en-label]");
    var enNum = document.querySelector("[data-time-en]");
    var zhNum = document.querySelector("[data-time-zh]");
    var barEn = document.querySelector("[data-time-bar-en]");
    var barZh = document.querySelector("[data-time-bar-zh]");
    var presets = Array.prototype.slice.call(document.querySelectorAll("[data-preset]"));

    function update(value) {
      var en = Number(value);
      var buffer = 10;
      var zh = 180 - en - buffer;
      if (enLabel) enLabel.textContent = en;
      if (enNum) enNum.textContent = en;
      if (zhNum) zhNum.textContent = zh;
      if (barEn) barEn.style.width = (en / 180 * 100) + "%";
      if (barZh) barZh.style.width = (zh / 180 * 100) + "%";
      presets.forEach(function (p) {
        p.classList.toggle("is-active", Number(p.getAttribute("data-preset")) === en);
      });
    }

    range.addEventListener("input", function () { update(range.value); });
    presets.forEach(function (p) {
      p.addEventListener("click", function () {
        range.value = p.getAttribute("data-preset");
        update(range.value);
      });
    });
    update(range.value);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
