/**
 * Keep the embedded browser client in the writing direction of the active locale.
 * The host owns the language choice and updates <html lang>; this plugin follows it.
 */
const RTL_LANGUAGE = /^(fa|ar)(?:-|$)/i;

const RTL_CSS = `
html[data-nanomuse][dir="rtl"] {
  direction: rtl;
  --nm-font: "Noto Sans Arabic", "Noto Naskh Arabic", Tahoma, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
html[data-nanomuse][dir="rtl"] :is(input, textarea, select, [contenteditable="true"]) {
  direction: rtl;
  text-align: start;
}
html[data-nanomuse][dir="rtl"] :is(input[type="email"], input[type="url"], input[type="tel"], input[type="number"], input[inputmode="numeric"]) {
  direction: ltr;
  text-align: left;
}
html[data-nanomuse][dir="rtl"] :is(code, pre, .nm-mono, [data-code], [dir="ltr"]) {
  direction: ltr;
  unicode-bidi: isolate;
  text-align: left;
}
html[data-nanomuse][dir="rtl"] :is(.nm-drawer, .nm-popover, .nm-menu) {
  text-align: start;
}
html[data-nanomuse][dir="rtl"] :is(.nm-chat-open, .nm-search-row, .nm-doc-body th, .nm-doc-body td, .nm-task-step, .nm-pf-doc, .nm-row-link, .nm-settings-cell, .nm-cn-main, .nm-ob-card, .nm-chip, .nm-md th, .nm-md td, .nm-cat-row, .nm-lib-shelf, .nm-row-button, .nm-st-cell, .nm-traj-open) {
  text-align: start;
}
html[data-nanomuse][dir="rtl"] .nm-hotkey-hint { text-align: left; }
html[data-nanomuse][dir="rtl"] .nm-rail-dot { right: auto; left: 9px; }
html[data-nanomuse][dir="rtl"] .nm-col,
html[data-nanomuse][dir="rtl"] .nm-task-steps,
html[data-nanomuse][dir="rtl"] .nm-settings-nav,
html[data-nanomuse][dir="rtl"] .nm-lib-col { border-right: 0; border-left: 1px solid var(--nm-divider); }
html[data-nanomuse][dir="rtl"] .nm-chat-more,
html[data-nanomuse][dir="rtl"] .nm-cn-copy,
html[data-nanomuse][dir="rtl"] .nm-ob-pager,
html[data-nanomuse][dir="rtl"] .nm-lib-tick,
html[data-nanomuse][dir="rtl"] .nm-st-tag,
html[data-nanomuse][dir="rtl"] .nm-traj-chip { right: auto; left: 8px; }
html[data-nanomuse][dir="rtl"] .nm-header-back { left: auto; right: 14px; }
html[data-nanomuse][dir="rtl"] .nm-split,
html[data-nanomuse][dir="rtl"] .nm-pf { right: auto; left: 0; border-left: 0; border-right: 1px solid var(--nm-divider); }
html[data-nanomuse][dir="rtl"][data-nm-split] [class*="_centerCol"],
html[data-nanomuse][dir="rtl"][data-nm-profile] [class*="_centerCol"] { padding-right: 0; padding-left: var(--nm-split-w, 62vw); }
html[data-nanomuse][dir="rtl"][data-nm-profile] [class*="_centerCol"] { padding-left: 310px; }
html[data-nanomuse][dir="rtl"] .nm-pf-pen { right: auto; left: -2px; }
html[data-nanomuse][dir="rtl"] .nm-doc-tools { border-left: 0; border-right: 1px solid var(--nm-divider); margin-left: 0; margin-right: 4px; }
html[data-nanomuse][dir="rtl"] .nm-doc-state,
html[data-nanomuse][dir="rtl"] .nm-invite-code .nm-pill { margin-left: 0; margin-right: auto; }
html[data-nanomuse][dir="rtl"] .nm-chat-row:hover .nm-chat-title { padding-right: 0; padding-left: 22px; }
html[data-nanomuse][dir="rtl"] .nm-stop { margin-left: 0; margin-right: 4px; padding: 1px 5px 1px 8px; }
html[data-nanomuse][dir="rtl"] .nm-ap-scope-label,
html[data-nanomuse][dir="rtl"] .nm-fb-reasons,
html[data-nanomuse][dir="rtl"] .nm-fb-why,
html[data-nanomuse][dir="rtl"] .nm-goal-flag { margin-right: 6px; margin-left: 0; }
html[data-nanomuse][dir="rtl"] .nm-stopask-text,
html[data-nanomuse][dir="rtl"] .nm-room-busy { margin-left: 4px; margin-right: 0; }
html[data-nanomuse][dir="rtl"] .nm-post-action { margin-left: 0; margin-right: -6px; }
html[data-nanomuse][dir="rtl"] .nm-post-time-full,
html[data-nanomuse][dir="rtl"] .nm-traj-nav-sheet { margin-left: 0; margin-right: auto; }
html[data-nanomuse][dir="rtl"] .nm-fence-steps li::before { margin-right: 0; margin-left: 8px; }
html[data-nanomuse][dir="rtl"] :is(.nm-doc-body ul, .nm-doc-body ol, .nm-md ul, .nm-md ol, .nm-cn-steps, .nm-tool-list, .nm-sheet-steps) { padding-left: 0; padding-right: 20px; }
html[data-nanomuse][dir="rtl"] .nm-doc-body blockquote,
html[data-nanomuse][dir="rtl"] .nm-md blockquote { padding-left: 0; padding-right: 14px; border-left: 0; border-right: 3px solid var(--nm-divider); }
html[data-nanomuse][dir="rtl"] .nm-switch::after { left: auto; right: 3px; }
html[data-nanomuse][dir="rtl"] .nm-switch[aria-checked="true"]::after { transform: translateX(-16px); }
html[data-nanomuse][dir="rtl"] :is(.nm-pf, .nm-split) { animation-name: nm-slide-in-rtl; }
@keyframes nm-slide-in-rtl {
  from { transform: translateX(-24px); opacity: 0; }
  to { transform: none; opacity: 1; }
}
`;

export function installRtlDirection(): () => void {
  const root = document.documentElement;
  const previousDir = root.getAttribute("dir");
  const hadRtlClass = root.classList.contains("nm-rtl");
  let style = document.getElementById("nanomuse-rtl-direction") as HTMLStyleElement | null;
  const ownsStyle = !style;
  if (!style) {
    style = document.createElement("style");
    style.id = "nanomuse-rtl-direction";
    style.textContent = RTL_CSS;
    document.head.appendChild(style);
  }

  const sync = () => {
    const language = (root.lang || navigator.language || "en").trim().toLowerCase();
    const rtl = RTL_LANGUAGE.test(language);
    root.dir = rtl ? "rtl" : "ltr";
    root.classList.toggle("nm-rtl", rtl);
  };

  sync();
  const observer = new MutationObserver(sync);
  observer.observe(root, { attributes: true, attributeFilter: ["lang"] });
  window.addEventListener("languagechange", sync);

  return () => {
    observer.disconnect();
    window.removeEventListener("languagechange", sync);
    if (previousDir === null) root.removeAttribute("dir");
    else root.setAttribute("dir", previousDir);
    root.classList.toggle("nm-rtl", hadRtlClass);
    if (ownsStyle && style?.parentNode) style.parentNode.removeChild(style);
  };
}
