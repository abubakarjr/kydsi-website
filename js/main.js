/* ==========================================================================
   Kagarko Youth Digital Skills Initiative (KYDSI) — Minimal Client Script
   Handles: Mobile Menu, Curriculum Level Filtering, Pre-filled WhatsApp &
            Email Cohort Registration, Copy-Email Helper & Dynamic Year
   ========================================================================== */

(function () {
  "use strict";

  const COORDINATOR_WHATSAPP = "2348038098851";
  const ACADEMY_EMAIL = "kydsi.academy@gmail.com";
  const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/JxaKcUhZ4Xp0vdQtb5sSaK?s=sw&p=a&iam=2";

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  // 2. Dynamic Copyright Year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // 3. Curriculum Level Filter (curriculum.html)
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const weekCards = document.querySelectorAll(".week-card[data-level]");

  if (filterButtons.length && weekCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        weekCards.forEach(function (card) {
          const level = card.getAttribute("data-level");
          if (selected === "all" || level === selected) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });
  }

  // 4. Copy Official Email Helper
  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ACADEMY_EMAIL).then(function () {
          const original = btn.textContent;
          btn.textContent = "Copied: " + ACADEMY_EMAIL;
          setTimeout(function () {
            btn.textContent = original;
          }, 2200);
        });
      }
    });
  });

  // 5. Cohort Registration & Partnership Form (contact.html)
  const cohortForm = document.getElementById("kydsiApplicationForm");
  const feedbackBox = document.getElementById("formFeedback");
  const sendEmailBtn = document.getElementById("sendViaEmailBtn");

  function buildSubmissionMessage() {
    const fullName = (document.getElementById("fullName") || {}).value.trim();
    const phone = (document.getElementById("phone") || {}).value.trim();
    const location = (document.getElementById("location") || {}).value.trim();
    const category = (document.getElementById("category") || {}).value;
    const device = (document.getElementById("device") || {}).value;
    const goal = (document.getElementById("goal") || {}).value.trim();

    if (!fullName || !phone || !location) {
      return { valid: false };
    }

    const lines = [
      "Hello KYDSI Academy Team,",
      "",
      "I would like to register / connect with the Kagarko Youth Digital Skills Initiative (6-Week Mobile-First Academy):",
      "• Full Name: " + fullName,
      "• WhatsApp / Phone: " + phone,
      "• Community / Location: " + location,
      "• Category: " + category,
      "• Primary Device: " + device,
      goal ? "• Goal / Message: " + goal : ""
    ].filter(Boolean);

    return {
      valid: true,
      fullName: fullName,
      category: category,
      message: lines.join("\n")
    };
  }

  if (cohortForm && feedbackBox) {
    cohortForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = buildSubmissionMessage();

      if (!data.valid) {
        feedbackBox.className = "form-feedback error";
        feedbackBox.textContent = "Please enter your Full Name, WhatsApp/Phone Number, and Community/Location before submitting.";
        return;
      }

      const waUrl = "https://wa.me/" + COORDINATOR_WHATSAPP + "?text=" + encodeURIComponent(data.message);
      feedbackBox.className = "form-feedback show";
      feedbackBox.innerHTML =
        "<strong>Registration summary prepared for " +
        data.fullName.replace(/</g, "&lt;") +
        "!</strong> Opening WhatsApp to send your details, and make sure you also join the official <a href=\"" +
        WHATSAPP_GROUP_URL +
        "\" target=\"_blank\" rel=\"noopener noreferrer\"><strong>KYDSI WhatsApp Community Group</strong></a>.";

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });

    if (sendEmailBtn) {
      sendEmailBtn.addEventListener("click", function () {
        const data = buildSubmissionMessage();
        if (!data.valid) {
          feedbackBox.className = "form-feedback error";
          feedbackBox.textContent = "Please enter your Full Name, WhatsApp/Phone Number, and Community/Location first.";
          return;
        }

        const subject = "KYDSI Cohort Registration — " + data.fullName + " (" + data.category + ")";
        const mailtoUrl =
          "mailto:" +
          ACADEMY_EMAIL +
          "?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(data.message);

        feedbackBox.className = "form-feedback show";
        feedbackBox.innerHTML =
          "Opening your email app addressed to <strong>" +
          ACADEMY_EMAIL +
          "</strong>. You can also join our <a href=\"" +
          WHATSAPP_GROUP_URL +
          "\" target=\"_blank\" rel=\"noopener noreferrer\"><strong>WhatsApp Onboarding Group</strong></a> right away.";

        window.location.href = mailtoUrl;
      });
    }
  }

  // 6. Low-Bandwidth Click-to-Load YouTube Tutorial Playlist
  document.querySelectorAll("[data-load-playlist]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const playlistId = trigger.getAttribute("data-load-playlist");
      const container = trigger.closest(".video-aspect");
      if (!playlistId || !container) return;

      const iframe = document.createElement("iframe");
      iframe.src =
        "https://www.youtube-nocookie.com/embed/videoseries?list=" +
        encodeURIComponent(playlistId) +
        "&autoplay=1&rel=0";
      iframe.title = "Kagarko Youth Digital Skills Initiative — YouTube Tutorial Playlist";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";

      container.innerHTML = "";
      container.appendChild(iframe);
    });
  });
})();
