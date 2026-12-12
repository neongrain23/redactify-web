// Replace APP_STORE_URL with your live App Store URL once published
const APP_STORE_URL = "https://apps.apple.com/us/app/redactify-redact-pdf-photos/id6806600287";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.redactify";

document.querySelectorAll("[data-app-store-link]").forEach((el) => {
  el.href = APP_STORE_URL;
});

document.querySelectorAll("[data-play-store-link]").forEach((el) => {
  el.href = PLAY_STORE_URL;
});
