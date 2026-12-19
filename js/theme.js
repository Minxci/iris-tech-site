// Iris Tech theme: runs in the <head> on every page.
// 1. Sets dark or light mode before the page draws (no flash).
// 2. Hooks up the toggle button and footer year once the page loads.

(function () {
  var saved = null;
  try { saved = localStorage.getItem("iris-theme"); } catch (e) {}
  var theme = saved || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  document.documentElement.setAttribute("data-theme", theme);
})();

document.addEventListener("DOMContentLoaded", function () {
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("iris-theme", next); } catch (e) {}
    });
  }
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});