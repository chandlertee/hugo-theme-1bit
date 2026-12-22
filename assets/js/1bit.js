// Theme toggle: Auto (follow the OS) -> Dark -> Light -> Auto.
// The choice is applied as data-1bit-theme on <html>; an inline script in
// <head> re-applies a saved choice before first paint.
(() => {
  const KEY = "1bit-theme";
  const order = ["auto", "dark", "light"];
  const root = document.documentElement;
  const button = document.querySelector(".theme-toggle");
  if (!button) return;

  const read = () => {
    try { return localStorage.getItem(KEY) || "auto"; } catch { return "auto"; }
  };
  const apply = (mode) => {
    if (mode === "auto") root.removeAttribute("data-1bit-theme");
    else root.setAttribute("data-1bit-theme", mode);
    // Labels come from data attributes, so they follow the site's i18n.
    const label = button.dataset[mode] || mode;
    button.querySelector("span").textContent = label;
    button.setAttribute("aria-label", `${button.textContent}. ${button.dataset.change || "Change theme"}`);
  };

  button.hidden = false;
  apply(read());
  button.addEventListener("click", () => {
    const next = order[(order.indexOf(read()) + 1) % order.length];
    try {
      if (next === "auto") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, next);
    } catch {}
    apply(next);
  });
})();
