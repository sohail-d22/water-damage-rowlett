/* Minimal, dependency-free. Only job: toggle the mobile nav panel.
   Sticky call bar and submenus are handled in CSS. Keeps INP low. */
(function () {
  "use strict";
  var btn = document.querySelector(".nav-toggle");
  var panel = document.getElementById("mobile-menu");
  if (!btn || !panel) return;

  btn.addEventListener("click", function () {
    var open = panel.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // Close the panel when a real link is tapped
  panel.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.tagName === "A" && !t.classList.contains("grp-label")) {
      panel.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
})();
