// Handles loading screen visibility once resources are ready.
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => loader.classList.add("hide"), 700);
  }
});

const menuToggle = document.getElementById("menuToggle");
const navRight = document.getElementById("navRight");

if (menuToggle && navRight) {
  menuToggle.addEventListener("click", () => {
    navRight.classList.toggle("open");
  });

  navRight.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navRight.classList.remove("open"));
  });
}

// Typewriter effect for hero heading.
const typedTextElement = document.getElementById("typedText");
const heroText = "Enhancing Your Natural Beauty \uD83D\uDC84";
let textIndex = 0;

function typeHeroText() {
  if (!typedTextElement) return;
  typedTextElement.textContent = "";

  function typeNext() {
    if (textIndex < heroText.length) {
      typedTextElement.textContent += heroText.charAt(textIndex);
      textIndex += 1;
      setTimeout(typeNext, 70);
    }
  }

  typeNext();
}

typeHeroText();

// Scroll reveal animation using IntersectionObserver.
const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

// Testimonial slider with autoplay.
const testimonials = document.querySelectorAll(".testimonial");
const prevReview = document.getElementById("prevReview");
const nextReview = document.getElementById("nextReview");
let reviewIndex = 0;

function showReview(index) {
  testimonials.forEach((review) => review.classList.remove("active"));
  testimonials[index].classList.add("active");
}

if (testimonials.length > 0) {
  showReview(reviewIndex);

  function nextSlide() {
    reviewIndex = (reviewIndex + 1) % testimonials.length;
    showReview(reviewIndex);
  }

  function prevSlide() {
    reviewIndex = (reviewIndex - 1 + testimonials.length) % testimonials.length;
    showReview(reviewIndex);
  }

  nextReview?.addEventListener("click", nextSlide);
  prevReview?.addEventListener("click", prevSlide);

  setInterval(nextSlide, 4500);
}

// Gallery lightbox behavior.
const galleryItems = document.querySelectorAll(".gallery__item");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
}

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const imageUrl = item.getAttribute("data-image");
    if (!lightbox || !lightboxImage || !imageUrl) return;

    lightboxImage.src = imageUrl;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// Small glitter effect generator for premium visual feel.
const sparkleLayer = document.querySelector(".sparkle-layer");

if (sparkleLayer) {
  const sparkleCount = 26;

  for (let i = 0; i < sparkleCount; i += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.bottom = `${-10 - Math.random() * 100}px`;
    sparkle.style.animationDuration = `${8 + Math.random() * 8}s`;
    sparkle.style.animationDelay = `${Math.random() * 6}s`;
    sparkle.style.opacity = String(0.35 + Math.random() * 0.7);
    sparkleLayer.appendChild(sparkle);
  }
}

// Basic form handling placeholder.
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thank you! Your inquiry has been received. We will contact you shortly.");
    contactForm.reset();
  });
}

// Footer year.
const year = document.getElementById("year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

// Back-to-top button visibility and smooth behavior.
const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 320) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  });

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

