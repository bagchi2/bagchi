/* Local-only replacement for the original portfolio manager.
   The original rendered HTML is preserved unless you edit content.js. */
(function () {
  window.__room = function (room, baked, stamp, box) {
    var data = window.PORTFOLIO_CONTENT && window.PORTFOLIO_CONTENT[room];
    if (!Array.isArray(data) || JSON.stringify(data) === JSON.stringify(baked)) return baked;
    var el = box && document.getElementById(box);
    if (el) el.innerHTML = '';
    return data;
  };
})();
