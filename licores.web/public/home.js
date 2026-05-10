// ═══════════════════════════════════════
// NAVBAR EFECTO SCROLL
// ═══════════════════════════════════════
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


// ═══════════════════════════════════════
// MENÚ MOBILE
// ═══════════════════════════════════════
const navToggle = document.querySelector(".nav-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

navToggle.addEventListener("click", () => {

  navToggle.classList.toggle("open");
  mobileMenu.classList.toggle("open");

  const expanded =
    navToggle.getAttribute("aria-expanded") === "true";

  navToggle.setAttribute(
    "aria-expanded",
    !expanded
  );

});


// Cerrar menú al hacer click
document.querySelectorAll(".mobile-menu a").forEach(link => {

  link.addEventListener("click", () => {

    navToggle.classList.remove("open");
    mobileMenu.classList.remove("open");

    navToggle.setAttribute(
      "aria-expanded",
      false
    );

  });

});


// ═══════════════════════════════════════
// SCROLL SUAVE
// ═══════════════════════════════════════
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function (e) {

    e.preventDefault();

    const target =
      document.querySelector(
        this.getAttribute("href")
      );

    if (target) {

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }

  });

});


// ═══════════════════════════════════════
// REVEAL ANIMATION
// ═══════════════════════════════════════
const revealElements =
  document.querySelectorAll(".reveal");

const revealOnScroll = () => {

  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {

    const elementTop =
      element.getBoundingClientRect().top;

    const delay =
      element.dataset.delay || 0;

    if (elementTop < windowHeight - 100) {

      setTimeout(() => {
        element.classList.add("visible");
      }, delay);

    }

  });

};

window.addEventListener(
  "scroll",
  revealOnScroll
);

window.addEventListener(
  "load",
  revealOnScroll
);


// ═══════════════════════════════════════
// CONTADOR ANIMADO
// ═══════════════════════════════════════
const counters =
  document.querySelectorAll(".stat-number");

const animateCounter = (counter) => {

  const target =
    Number(counter.dataset.count);

  const suffix =
    counter.dataset.suffix || "";

  let current = 0;

  const increment = target / 120;

  const updateCounter = () => {

    current += increment;

    if (current < target) {

      counter.textContent =
        Math.floor(current) + suffix;

      requestAnimationFrame(updateCounter);

    } else {

      counter.textContent =
        target + suffix;

    }

  };

  updateCounter();

};


// Activar contador solo una vez
const statsSection =
  document.querySelector(".stats-section");

let countersStarted = false;

const statsObserver =
  new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (
        entry.isIntersecting &&
        !countersStarted
      ) {

        counters.forEach(counter => {
          animateCounter(counter);
        });

        countersStarted = true;

      }

    });

  }, {
    threshold: 0.4
  });

statsObserver.observe(statsSection);


// ═══════════════════════════════════════
// PARALLAX HERO
// ═══════════════════════════════════════
const heroBg =
  document.querySelector(".hero-bg");

window.addEventListener("scroll", () => {

  const scrollY = window.scrollY;

  if (heroBg) {

    heroBg.style.transform =
      `scale(1.04) translateY(${scrollY * 0.18}px)`;

  }

});


// ═══════════════════════════════════════
// EFECTO HOVER PRODUCTOS
// ═══════════════════════════════════════
const productCards =
  document.querySelectorAll(".product-card");

productCards.forEach(card => {

  card.addEventListener("mouseenter", () => {

    card.style.boxShadow =
      "0 15px 40px rgba(0,0,0,0.35)";

  });

  card.addEventListener("mouseleave", () => {

    card.style.boxShadow = "none";

  });

});


// ═══════════════════════════════════════
// FOOTER YEAR AUTOMÁTICO
// ═══════════════════════════════════════
const footerYear =
  document.getElementById("footer-year");

if (footerYear) {

  footerYear.textContent =
    new Date().getFullYear();

}