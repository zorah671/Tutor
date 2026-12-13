/* ==========================================================
   Jorame I. Tutor — Portfolio scripts
   1. Theme toggle   2. Mobile menu   3. Active nav link
   4. Project display   5. Contact form (Formspree)   6. Footer year
   ========================================================== */

(function () {
  "use strict";

  const root = document.documentElement;

  /* ---------- 1. Theme toggle ---------- */
  const themeBtn = document.getElementById("themeToggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeBtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0c1322" : "#f6f7fb");
  }

  let savedTheme = null;
  try { savedTheme = localStorage.getItem("theme"); } catch (e) { /* storage may be blocked */ }
  applyTheme(savedTheme === "light" ? "light" : "dark");

  themeBtn.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
  });

  /* ---------- 2. Mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menuBtn.addEventListener("click", function () {
    setMenu(!nav.classList.contains("open"));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- 3. Active nav link while scrolling ---------- */
  const links = Array.from(nav.querySelectorAll("a"));
  const sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            links.forEach(function (a) {
              a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---------- 4. Project display ----------
     The RFID animation runs in CSS alone. This only adds a small
     3D tilt that follows the mouse (skipped for touch and reduced motion). */
  const showcase = document.getElementById("showcase");
  if (
    showcase &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.matchMedia("(pointer: fine)").matches
  ) {
    showcase.addEventListener("pointermove", function (e) {
      const r = showcase.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      showcase.style.transform =
        "perspective(1000px) rotateY(" + (x * 6).toFixed(2) + "deg) rotateX(" + (-y * 6).toFixed(2) + "deg)";
    });
    showcase.addEventListener("pointerleave", function () { showcase.style.transform = ""; });
  }

  /* ---------- 5. Contact form (sends through Formspree) ---------- */
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = form.querySelector('button[type="submit"]');
  const FORMSPREE_URL = "https://formspree.io/f/mnpvdnbd"; // example: https://formspree.io/f/abcdwxyz
  const MY_EMAIL = "JorameTutor@gmail.com";

  function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    const name = form.elements.name;
    const email = form.elements.email;
    const message = form.elements.message;

    let ok = true;
    [name, email, message].forEach(function (f) {
      const bad = !f.value.trim() || (f === email && !validEmail(f.value.trim()));
      f.setAttribute("aria-invalid", String(bad));
      if (bad) ok = false;
    });

    if (!ok) {
      statusEl.textContent = "Please fill in your name, a valid email and a message.";
      return;
    }

    const label = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    statusEl.textContent = "";

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.value.trim(),
          email: email.value.trim(),
          message: message.value.trim()
        })
      });

      if (res.ok) {
        form.reset();
        statusEl.textContent = "Thank you! Your message was sent.";
      } else {
        statusEl.textContent = "It could not be sent. Please email me at " + MY_EMAIL + ".";
      }
    } catch (err) {
      statusEl.textContent = "No connection. Please email me at " + MY_EMAIL + ".";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = label;
    }
  });

  /* ---------- Skills marquee: duplicate tiles so the loop has no gap ---------- */
  document.querySelectorAll(".marquee-track").forEach(function (track) {
    Array.from(track.children).forEach(function (tile) {
      const copy = tile.cloneNode(true);
      copy.classList.add("clone");
      copy.setAttribute("aria-hidden", "true");
      track.appendChild(copy);
    });
  });

  /* ---------- 6. Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();