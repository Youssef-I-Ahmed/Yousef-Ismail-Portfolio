// Reveal animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal,.reveal-left,.reveal-right").forEach((el) => observer.observe(el));

// Counter animation
function animateCounter(el, target) {
  let current = 0;
  const step = Math.max(target / 45, 1);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + (target >= 20 ? "+" : "");
  }, 28);
}

const statsBar = document.querySelector(".stats-bar");
if (statsBar) {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll("[data-target]").forEach((el) => animateCounter(el, Number(el.dataset.target)));
        statsObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );
  statsObserver.observe(statsBar);
}

// Navigation highlight
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  document.querySelectorAll("section[id]").forEach((section) => {
    const id = section.id;
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (!link) return;
    const active = scrollY >= section.offsetTop - 120 && scrollY < section.offsetTop + section.offsetHeight - 120;
    link.style.color = active ? "var(--gold)" : "";
  });
});

// Theme toggle with preference persistence
const toggleBtn = document.getElementById("theme-toggle");
const icon = toggleBtn?.querySelector("i");
let storedTheme = null;
try { storedTheme = localStorage.getItem("portfolio-theme"); } catch (_) {}
if (storedTheme === "light") document.body.classList.add("light-mode");

function syncThemeIcon() {
  if (!icon) return;
  const isLight = document.body.classList.contains("light-mode");
  icon.classList.toggle("fa-moon", !isLight);
  icon.classList.toggle("fa-sun", isLight);
}
syncThemeIcon();

toggleBtn?.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  try { localStorage.setItem("portfolio-theme", document.body.classList.contains("light-mode") ? "light" : "dark"); } catch (_) {}
  syncThemeIcon();
});


// Mobile navigation
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');
const menuIcon = menuToggle?.querySelector('i');

function closeMobileMenu() {
  navLinks?.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuIcon?.classList.add('fa-bars');
  menuIcon?.classList.remove('fa-xmark');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
  menuIcon?.classList.toggle('fa-bars', !isOpen);
  menuIcon?.classList.toggle('fa-xmark', Boolean(isOpen));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760) closeMobileMenu();
});
