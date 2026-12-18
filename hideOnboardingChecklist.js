// NAME: Hide Onboarding Checklist
// DESCRIPTION: Hides Spotify's "Getting started" onboarding checklist (top bar button, menu, home shelf, snackbar).
(function hideOnboardingChecklist() {
  if (!document.head || !document.body || !window.Spicetify?.Locale) {
    setTimeout(hideOnboardingChecklist, 300);
    return;
  }

  const style = document.createElement("style");
  style.id = "hide-onboarding-checklist";
  style.textContent = `
    button[style*="--onboarding-circle-percentage"],
    .jy82WZjqUqvESS_TN24y,
    .svkwA2IlmQCImZKANrdx,
    [data-tippy-root]:has(.svkwA2IlmQCImZKANrdx),
    section.ScLR7uQn_gzePTcbjoSN { display: none !important; }
  `;
  document.head.appendChild(style);

  // Fallback in case Spotify renames its classes: match its translated strings.
  const t = (k) => { try { return Spicetify.Locale.get(k); } catch { return null; } };
  const shelfTitle = t("web-player.onboarding-checklist.shelf.title");
  const tooltip = t("web-player.onboarding-checklist.widget.tooltip");
  const snack = t("web-player.onboarding-checklist.snackbar.message");

  const sweep = () => {
    if (tooltip) document.querySelectorAll(`button[aria-label="${CSS.escape(tooltip)}"]`).forEach((el) => (el.style.display = "none"));
    if (shelfTitle) document.querySelectorAll("section[data-shelf-collapsable] h2").forEach((h) => {
      if (h.textContent.trim() === shelfTitle) h.closest("section").style.display = "none";
    });
    if (snack) document.querySelectorAll("[role=alert], [role=status]").forEach((el) => {
      if (el.textContent.includes(snack)) el.style.display = "none";
    });
  };

  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; sweep(); });
  }).observe(document.body, { childList: true, subtree: true });
  sweep();
})();
