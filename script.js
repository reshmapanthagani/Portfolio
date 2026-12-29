document.addEventListener("DOMContentLoaded", () => {
  // Sticky header border/shadow on scroll
  const header = document.querySelector(".site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll reveal animations
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Interactive AI Image Generator preview switcher
  const artCanvas = document.getElementById("artCanvas");
  const artCaption = document.getElementById("artCaption");
  const promptChips = document.querySelectorAll(".prompt-chip");

  promptChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const theme = chip.getAttribute("data-art");
      const caption = chip.getAttribute("data-caption");

      promptChips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");

      if (artCanvas && theme) {
        artCanvas.setAttribute("data-theme", theme);
      }
      if (artCaption && caption) {
        artCaption.textContent = `"${caption}"`;
      }
    });
  });

  // Toast helper
  const toast = document.getElementById("toast");
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  };

  // Copy email button
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailEl = document.getElementById("emailAddress");

  if (copyBtn && emailEl) {
    copyBtn.addEventListener("click", async () => {
      const email = emailEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
        showToast("Email copied to clipboard ✨");
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 2000);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(emailEl);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        showToast("Email selected — press Ctrl+C to copy");
      }
    });
  }

  // Contact form -> pre-filled mailto draft
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("senderName")?.value.trim() || "";
      const email = document.getElementById("senderEmail")?.value.trim() || "";
      const message = document.getElementById("senderMsg")?.value.trim() || "";

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi Reshma,\n\n${message}\n\nBest,\n${name}\n${email}`
      );
      window.location.href = `mailto:panthagnireshma@gmail.com?subject=${subject}&body=${body}`;
      showToast("Opening your email app...");
    });
  }

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
