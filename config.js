// Replace with your live App Store URL once published
const APP_STORE_URL = "https://apps.apple.com";

document.querySelectorAll("[data-app-store-link]").forEach((el) => {
  el.href = APP_STORE_URL;
});
