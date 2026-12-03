// Connects the web page to the Android app (copy, vibration, full screen).
// Does nothing when the page is opened in a normal browser.
(function () {
  var A = window.AndroidApp;
  if (!A) return;

  var write = function (t) { A.copy(String(t)); return Promise.resolve(); };
  try {
    if (navigator.clipboard) navigator.clipboard.writeText = write;
    else Object.defineProperty(navigator, "clipboard", { value: { writeText: write } });
  } catch (e) {}

  navigator.vibrate = function (p) { A.vibrate(JSON.stringify(p)); return true; };

  var fs = false;
  var set = function (on) {
    fs = on; A.setImmersive(on);
    document.dispatchEvent(new Event("fullscreenchange"));
    return Promise.resolve();
  };
  try { Object.defineProperty(document, "fullscreenElement", { get: function () { return fs ? document.documentElement : null; } }); } catch (e) {}
  document.documentElement.requestFullscreen = function () { return set(true); };
  document.exitFullscreen = function () { return set(false); };
  window.__androidBack = function () {
    var sel = document.getElementById("dhikr-selector");
    if (sel && sel.classList.contains("open")) { sel.classList.remove("open"); return true; }
    var back = document.getElementById("back-btn");
    if (back && !back.classList.contains("hidden")) { back.click(); return true; }
    return false;
  };
})();
