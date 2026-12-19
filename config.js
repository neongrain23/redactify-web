// Replace APP_STORE_URL with your live App Store URL once published
const APP_STORE_URL = "https://apps.apple.com/us/app/redactify-redact-pdf-photos/id6806600287";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.redactify";

document.querySelectorAll("[data-app-store-link]").forEach((el) => {
  el.href = APP_STORE_URL;
});

document.querySelectorAll("[data-play-store-link]").forEach((el) => {
  el.href = PLAY_STORE_URL;
});

const highlightEl = document.querySelector("[data-typing-highlight]");
if (highlightEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const words = [
    "private info",
    "phone numbers",
    "emails",
    "signatures",
    "faces & IDs",
    "account numbers",
    "license plates",
  ];
  let wordIndex = 0;
  let charIndex = words[0].length;
  let deleting = true;

  highlightEl.classList.add("is-typing");

  const tick = () => {
    const current = words[wordIndex];
    if (deleting) {
      charIndex -= 1;
      highlightEl.textContent = current.slice(0, charIndex) || "\u200B";
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, 280);
        return;
      }
      setTimeout(tick, 42);
    } else {
      charIndex += 1;
      highlightEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 70);
    }
  };

  setTimeout(tick, 1800);
}
