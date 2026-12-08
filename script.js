(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = Array.from(document.querySelectorAll(".nav-link"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const copyButtons = Array.from(document.querySelectorAll(".copy-btn"));
  const contactForm = document.getElementById("contact-form");
  const toast = document.getElementById("toast");

  // 1. Theme Persistence
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  // 2. Mobile Navigation Drawer
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Active Section Highlighting on Scroll
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 120;
    let currentId = "";

    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    navItems.forEach((item) => {
      const hrefId = item.getAttribute("href")?.slice(1);
      item.classList.toggle("active", hrefId === currentId);
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 4. Project Category Filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle("active", isSelected);
        b.setAttribute("aria-selected", String(isSelected));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const matches = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // 5. Toast Helper & Copy Buttons
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  };

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied "${value}" to clipboard`);
      } catch {
        showToast("Unable to copy automatically");
      }
    });
  });

  // 6. Contact Form -> Mailto Composer
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("sender-name")?.value.trim() || "";
    const subject = document.getElementById("sender-subject")?.value.trim() || "";
    const message = document.getElementById("sender-message")?.value.trim() || "";

    const body = `Hi Dheepan,\n\n${message}\n\nBest regards,\n${name}`;
    const mailtoUrl = `mailto:dheepanchakravathi.s2024cce@sece.ac.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    showToast("Opening your email client...");
  });

  // 7. Scroll Reveal Animation
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // 8. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
