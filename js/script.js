/* ==========================================================================
   ZENVORA DIGITAL — Vanilla JavaScript interactions

   KONFIGURASI (satu tempat)
   -------------------------
   WHATSAPP_NUMBER : nomor WhatsApp bisnis (digit, tanpa +).
   SITE_CONFIG     : email dan URL Instagram. Kosongkan jika belum tersedia.

   Fitur:
   - navbar sticky, menu mobile, smooth scroll, active link
   - scroll reveal / stagger
   - integrasi WhatsApp terpusat dengan pesan sesuai konteks tombol
   - pilihan hosting paket (No Hosting / With Hosting)
   - detail kontak yang otomatis menjadi tautan saat dikonfigurasi
   - portfolio + modal dipertahankan untuk diaktifkan kembali nanti
   - parallax hero, scroll progress, kembali ke atas
   ========================================================================== */
(function () {
  "use strict";

  /* ----------------------------------------------------------------------
     KONFIGURASI KONTAK BISNIS
     ---------------------------------------------------------------------- */
  const WHATSAPP_NUMBER = "6281382406534"; // +6289643334333

  const SITE_CONFIG = {
    email: "farajmuafaa@gmail.com",

    // URL lengkap (https://instagram.com/zenvoradigital.id/). Kosongkan jika akun belum tersedia.
    instagram: "https://instagram.com/zenvoradigital.id"
  };

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const MOBILE_NAV_WIDTH = 1080;

  const waNumber = (WHATSAPP_NUMBER || "").replace(/\D/g, "");
  const waReady = /^\d{8,15}$/.test(waNumber);

  /* ----------------------------------------------------------------------
     Pesan WhatsApp — satu tempat untuk semua konteks
     ---------------------------------------------------------------------- */
  const MESSAGES = {
    general: "Halo Zenvora Digital, saya ingin berkonsultasi mengenai kebutuhan layanan digital.",
    service: (service) => `Halo Zenvora Digital, saya ingin berkonsultasi mengenai layanan ${service}.`,
    package: (pkg, hosting, price) => {
      const hostingText = {
        no: "tanpa Hosting",
        with: "dengan Hosting by Netlify",
        domain: "dengan Hosting by Netlify dan Custom Domain"
      }[hosting] || "tanpa Hosting";
      const closing = pkg === "Professional"
        ? "Saya ingin mengetahui detail layanan dan proses pengerjaannya."
        : "Saya ingin konsultasi lebih lanjut mengenai layanan tersebut.";
      return `Halo Zenvora Digital, saya tertarik dengan Paket ${pkg} ${hostingText} seharga ${price}. ${closing}`;
    },
    custom: "Halo Zenvora Digital, saya ingin berkonsultasi mengenai kebutuhan custom digital solution."
  };

  function buildWhatsAppUrl(message, number = waNumber) {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  function messageFor(button) {
    const key = button.dataset.waKey;
    if (key === "service") return MESSAGES.service(button.dataset.service || "layanan digital");
    if (key === "package") {
      return MESSAGES.package(
        button.dataset.package || "Basic",
        button.dataset.hosting || "no",
        button.dataset.price || ""
      );
    }
    if (key === "custom") return MESSAGES.custom;
    return MESSAGES.general;
  }

  /* ----------------------------------------------------------------------
     Notifikasi ringan saat nomor WhatsApp belum dikonfigurasi
     ---------------------------------------------------------------------- */
  const toast = $("#waToast");
  const contactStatus = $("#waStatus");
  let toastTimer = null;

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      window.setTimeout(() => { toast.hidden = true; }, 320);
    }, 6000);
  }

  function openWhatsApp(message) {
    if (!waReady) {
      const text = "Nomor WhatsApp belum dikonfigurasi. Isi WHATSAPP_NUMBER di js/script.js, lalu klik tombol ini kembali.";
      showToast(text);
      if (contactStatus) {
        contactStatus.textContent = text;
        contactStatus.hidden = false;
        contactStatus.classList.add("is-warning");
      }
      return;
    }

    if (contactStatus) contactStatus.hidden = true;
    const url = buildWhatsAppUrl(message, waNumber);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  }

  /* ----------------------------------------------------------------------
     Semua tombol WhatsApp
     ---------------------------------------------------------------------- */
  const waButtons = $$(".wa-link");
  waButtons.forEach((button) => {
    button.addEventListener("click", () => openWhatsApp(messageFor(button)));
  });

  /* ----------------------------------------------------------------------
     Pilihan hosting pada kartu harga
     ---------------------------------------------------------------------- */
  $$(".hosting-options").forEach((group) => {
    const options = $$(".hosting-option", group);
    const card = group.closest(".price-card");
    const cta = card ? $(".wa-link", card) : null;

    options.forEach((option) => {
      option.addEventListener("click", () => {
        options.forEach((item) => {
          const active = item === option;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });

        // Pesan CTA mengikuti opsi hosting yang sedang dipilih.
        if (cta) {
          cta.dataset.hosting = option.dataset.hosting || "no";
          cta.dataset.price = option.dataset.price || "";
        }
      });
    });
  });

  /* ----------------------------------------------------------------------
     Tahun di footer
     ---------------------------------------------------------------------- */
  $$("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  /* ----------------------------------------------------------------------
     Delay bertahap untuk animasi reveal
     ---------------------------------------------------------------------- */
  $$(".stagger").forEach((group) => {
    Array.from(group.children).forEach((child, index) => {
      if (!child.style.getPropertyValue("--delay")) {
        child.style.setProperty("--delay", `${(index * 0.07).toFixed(3)}s`);
      }
    });
  });

  /* ----------------------------------------------------------------------
     Header sticky, progress bar, tombol kembali ke atas
     ---------------------------------------------------------------------- */
  const header = $("#header");
  const progress = $("#scrollProgress");
  const toTop = $("#toTop");
  let scrollTicking = false;

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (header) header.classList.toggle("is-scrolled", y > 18);
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    if (toTop) toTop.classList.toggle("is-visible", y > 620);

    scrollTicking = false;
  }

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(onScroll);
      scrollTicking = true;
    }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ----------------------------------------------------------------------
     Menu mobile
     ---------------------------------------------------------------------- */
  const menuToggle = $("#menuToggle");
  const menu = $("#primaryMenu");

  function setMenu(open) {
    if (!menu || !menuToggle) return;
    menu.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    document.body.classList.toggle("menu-open", open);
  }

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!menu.classList.contains("is-open")) return;
      if (menu.contains(event.target) || menuToggle.contains(event.target)) return;
      setMenu(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > MOBILE_NAV_WIDTH) setMenu(false);
    });
  }

  /* ----------------------------------------------------------------------
     Smooth scrolling untuk tautan internal
     ---------------------------------------------------------------------- */
  const headerOffset = () => {
    const raw = getComputedStyle(document.documentElement).getPropertyValue("--header-h");
    return (parseInt(raw, 10) || 74) + 14;
  };

  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.getElementById(hash.slice(1));
      if (!target || target.hidden) return;

      event.preventDefault();
      // Tutup menu lebih dulu agar body tidak dalam kondisi scroll-locked.
      setMenu(false);
      const top = hash === "#home" ? 0 : target.getBoundingClientRect().top + window.scrollY - headerOffset();
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  /* ----------------------------------------------------------------------
     Scroll reveal
     ---------------------------------------------------------------------- */
  const revealItems = $$(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* ----------------------------------------------------------------------
     Active nav link
     ---------------------------------------------------------------------- */
  const navLinks = $$(".nav__links a");
  if ("IntersectionObserver" in window && navLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    ["home", "about", "services", "process", "pricing", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section) => section && !section.hidden)
      .forEach((section) => sectionObserver.observe(section));
  }

  /* ----------------------------------------------------------------------
     Detail kontak: email, WhatsApp, Instagram
     ---------------------------------------------------------------------- */
  $$("[data-contact-email]").forEach((el) => {
    const email = (SITE_CONFIG.email || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      el.textContent = "Belum dikonfigurasi";
      return;
    }
    const link = document.createElement("a");
    link.href = `mailto:${email}`;
    link.textContent = email;
    el.textContent = "";
    el.appendChild(link);
  });

  const whatsappLabel = $("[data-whatsapp-label]");
  if (whatsappLabel) {
    if (waReady) {
      const link = document.createElement("a");
      // Tautan info kontak memakai URL langsung sesuai permintaan.
      link.href = `https://wa.me/${waNumber}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `+${waNumber}`;
      whatsappLabel.textContent = "";
      whatsappLabel.appendChild(link);
    } else {
      whatsappLabel.textContent = "Belum dikonfigurasi";
    }
  }

  const SOCIAL_LABELS = { instagram: "Instagram" };
  $$("[data-social-slot]").forEach((slot) => {
    const name = slot.dataset.socialSlot;
    const url = (SITE_CONFIG[name] || "").trim();
    const label = SOCIAL_LABELS[name] || name;
    const isChip = slot.classList.contains("social-chip");
    const icon = slot.querySelector("svg");

    if (!url || !/^https?:\/\//i.test(url)) {
      if (!isChip) slot.textContent = "Belum dikonfigurasi";
      slot.title = `${label} belum dikonfigurasi`;
      return;
    }

    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = label;
    link.setAttribute("aria-label", label);

    // Chip sosial memakai logo resmi; baris detail memakai nama platform.
    if (isChip && icon) link.appendChild(icon.cloneNode(true));
    else link.textContent = label;

    slot.textContent = "";
    slot.appendChild(link);
    slot.classList.add("is-linked");
  });

  /* ----------------------------------------------------------------------
     Portfolio + modal — dipertahankan agar bisa diaktifkan kembali
     ---------------------------------------------------------------------- */
  const filterButtons = $$(".project-filters button");
  const projectCards = $$(".project-card");
  const projectCount = $("#projectCount");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      if (!filter) return;

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      let visible = 0;
      projectCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });

      if (projectCount) {
        projectCount.textContent = `Showing ${visible} concept project${visible === 1 ? "" : "s"}`;
      }
    });
  });

  const projectModal = $("#projectModal");
  let lastFocusedElement = null;

  function closeProjectModal() {
    if (!projectModal) return;
    if (typeof projectModal.close === "function") projectModal.close();
    else projectModal.removeAttribute("open");
  }

  $$("[data-project-open]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".project-card");
      if (!projectModal || !card) return;

      lastFocusedElement = button;
      const category = $("#modalCategory");
      const title = $("#modalTitle");
      const description = $("#modalDescription");
      const tech = $("#modalTech");

      if (category) category.textContent = card.dataset.categoryLabel || "Concept project";
      if (title) title.textContent = card.dataset.title || "Project concept";
      if (description) description.textContent = card.dataset.description || "";

      if (tech) {
        tech.textContent = "";
        (card.dataset.tech || "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
          .forEach((label) => {
            const tag = document.createElement("span");
            tag.textContent = label;
            tech.appendChild(tag);
          });
      }

      if (typeof projectModal.showModal === "function") projectModal.showModal();
      else projectModal.setAttribute("open", "");
      const closeButton = $("#modalClose");
      if (closeButton) closeButton.focus();
    });
  });

  if (projectModal) {
    const closeButton = $("#modalClose");
    if (closeButton) closeButton.addEventListener("click", closeProjectModal);

    projectModal.addEventListener("click", (event) => {
      if (event.target === projectModal) closeProjectModal();
    });
    projectModal.addEventListener("close", () => {
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    });

    const modalCta = $("#modalCta");
    if (modalCta) modalCta.addEventListener("click", closeProjectModal);
  }

  /* ----------------------------------------------------------------------
     Parallax hero halus pada perangkat pointer
     ---------------------------------------------------------------------- */
  const hero = $("#home");
  if (hero && canHover && !reduceMotion) {
    hero.addEventListener("mousemove", (event) => {
      hero.style.setProperty("--mx", (event.clientX / window.innerWidth - 0.5).toFixed(3));
      hero.style.setProperty("--my", (event.clientY / window.innerHeight - 0.5).toFixed(3));
    });
    hero.addEventListener("mouseleave", () => {
      hero.style.setProperty("--mx", "0");
      hero.style.setProperty("--my", "0");
    });
  }

  /* ----------------------------------------------------------------------
     API kecil untuk pengujian / integrasi berikutnya
     ---------------------------------------------------------------------- */
  window.ZenvoraDigital = {
    config: {
      whatsapp: WHATSAPP_NUMBER,
      email: SITE_CONFIG.email,
      instagram: SITE_CONFIG.instagram
    },
    messages: MESSAGES,
    isWhatsAppConfigured: () => waReady,
    buildWhatsAppUrl,
    messageFor,
    openWhatsApp
  };
})();
