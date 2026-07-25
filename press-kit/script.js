const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox img");
const lightboxClose = document.querySelector(".lightbox-close");
const videoFrame = document.querySelector(".video-frame");

if (window.location.protocol === "file:" && videoFrame) {
  const iframe = videoFrame.querySelector("iframe");
  const fallback = videoFrame.querySelector(".video-fallback");

  iframe?.remove();
  fallback?.removeAttribute("hidden");
}

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const fullImage = item.getAttribute("data-full");
    const thumbnail = item.querySelector("img");

    if (!fullImage || !lightbox || !lightboxImage) {
      return;
    }

    lightboxImage.src = fullImage;
    lightboxImage.alt = thumbnail?.alt || "Screenshot preview";

    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    }
  });
});

lightboxClose?.addEventListener("click", () => {
  lightbox?.close();
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});
