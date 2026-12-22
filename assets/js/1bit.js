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
  const metas = document.querySelectorAll('meta[name="theme-color"]');
  const apply = (mode) => {
    if (mode === "auto") root.removeAttribute("data-1bit-theme");
    else root.setAttribute("data-1bit-theme", mode);
    // Keep the browser's UI color in step: auto restores the per-OS pair.
    metas.forEach((m) => {
      const light = mode === "light" || (mode === "auto" && m.media);
      m.content = light ? "#f0f6f0" : "#222323";
    });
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

// Copy buttons on code blocks. Copies the code column only, so line
// numbers stay behind. Shown only where the Clipboard API exists.
(() => {
  if (!navigator.clipboard) return;
  for (const button of document.querySelectorAll(".code-copy")) {
    const block = button.closest(".code");
    const code = block.querySelector(".lntd:last-child code") || block.querySelector("pre code") || block.querySelector("pre");
    if (!code) continue;
    const label = button.textContent;
    let timer;
    button.hidden = false;
    button.addEventListener("click", async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(code.innerText.replace(/\n$/, ""));
        button.dataset.state = "copied";
        button.textContent = button.dataset.copied || "Copied";
      } catch {
        button.dataset.state = "failed";
      }
      timer = setTimeout(() => {
        delete button.dataset.state;
        button.textContent = label;
      }, 2000);
    });
  }
})();

// Click-to-play YouTube (shortcodes/youtube.html): nothing loads from
// YouTube until the reader clicks; then a youtube-nocookie player replaces
// the thumbnail.
(() => {
  for (const box of document.querySelectorAll(".video[data-youtube]")) {
    const link = box.querySelector(".video-play");
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const params = new URLSearchParams({ autoplay: "1" });
      if (box.dataset.start) params.set("start", box.dataset.start);
      const frame = document.createElement("iframe");
      frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.youtube)}?${params}`;
      frame.title = box.dataset.title || "YouTube video";
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      box.replaceChildren(frame);
      frame.focus();
    });
  }
})();
