// Handles loading screen visibility once resources are ready.
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => loader.classList.add("hide"), 700);
  }
});

const menuToggle = document.getElementById("menuToggle");
const navRight = document.getElementById("navRight");
const navOverlay = document.getElementById("navOverlay");

if (menuToggle && navRight && navOverlay) {
  const closeMenu = () => {
    navRight.classList.remove("open");
    navOverlay.classList.remove("open");
    navOverlay.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  const openMenu = () => {
    navRight.classList.add("open");
    navOverlay.classList.add("open");
    navOverlay.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navRight.classList.contains("open");
    if (isOpen) {
      closeMenu();
      return;
    }
    openMenu();
  });

  navRight.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href") || "";

      if (href.startsWith("#")) {
        const section = document.querySelector(href);
        if (section) {
          event.preventDefault();
          section.scrollIntoView({ behavior: "smooth", block: "start" });
          history.replaceState(null, "", href);
        }
      }

      closeMenu();
    });
  });

  navOverlay.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    const clickedOutside =
      !navRight.contains(event.target) && !menuToggle.contains(event.target);
    if (clickedOutside && navRight.classList.contains("open")) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) closeMenu();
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

// Stats count-up animation for dynamic numbers.
const statNumbers = document.querySelectorAll(".stat h3");

function animateStatCount(element, duration = 3200) {
  const rawValue = element.dataset.target || element.textContent?.trim() || "";
  const targetValue = Number.parseInt(rawValue.replace(/[^\d]/g, ""), 10);
  const suffix = rawValue.replace(/[\d]/g, "");

  if (Number.isNaN(targetValue)) return;

  const startTime = performance.now();
  element.classList.add("is-counting");

  function updateCount(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const easedProgress = 1 - (1 - progress) ** 3;
    const currentValue = Math.floor(targetValue * easedProgress);

    element.textContent = `${currentValue}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(updateCount);
    } else {
      element.textContent = `${targetValue}${suffix}`;
      element.classList.remove("is-counting");
    }
  }

  requestAnimationFrame(updateCount);
}

if (statNumbers.length > 0) {
  const statsObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const targetText = entry.target.dataset.target || entry.target.textContent || "";
        const targetValue = Number.parseInt(targetText.replace(/[^\d]/g, ""), 10);
        const duration = targetValue >= 1000 ? 5200 : 3200;
        animateStatCount(entry.target, duration);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.45 }
  );

  statNumbers.forEach((statNumber) => {
    const rawValue = statNumber.textContent?.trim() || "";
    statNumber.dataset.target = rawValue;
    const suffix = rawValue.replace(/[\d]/g, "");
    statNumber.textContent = `0${suffix}`;
    statsObserver.observe(statNumber);
  });
}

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
const galleryImages = document.querySelectorAll(".gallery__item img");
const galleryCards = document.querySelectorAll(".gallery__item");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox(imageSrc, imageAlt = "Gallery preview") {
  if (!lightbox || !lightboxImage || !imageSrc) return;
  lightboxImage.src = imageSrc;
  lightboxImage.alt = imageAlt;
  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
}

galleryImages.forEach((image) => {
  image.addEventListener("click", (event) => {
    event.stopPropagation();
    openLightbox(image.currentSrc || image.src, image.alt || "Gallery preview");
  });
});

// Before/After auto slider per gallery card.
galleryCards.forEach((card) => {
  let isAfterVisible = false;
  let sliderTimerId = null;

  const toggleSlide = () => {
    isAfterVisible = !isAfterVisible;
    card.classList.toggle("is-after", isAfterVisible);
  };

  const startSlider = () => {
    if (sliderTimerId) return;
    sliderTimerId = window.setInterval(toggleSlide, 3200);
  };

  const stopSlider = () => {
    if (!sliderTimerId) return;
    window.clearInterval(sliderTimerId);
    sliderTimerId = null;
  };

  card.classList.remove("is-after");
  startSlider();

  card.addEventListener("mouseenter", stopSlider);
  card.addEventListener("mouseleave", startSlider);
  card.addEventListener("focusin", stopSlider);
  card.addEventListener("focusout", startSlider);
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

