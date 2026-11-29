/* ==========================================================
   EDIT THIS BLOCK: fill in your own details here.
   Everything else on the page picks these values up automatically.
   ========================================================== */
const CONFIG = {
  email: "en24254406@git-india.edu.in",
  phone: "+91XXXXXXXXXX",            // <- your number, digits only with country code, e.g. +919876543210
  phoneText: "+91 98903 63075",      // <- how the number should look on the page
  linkedin: "https://www.linkedin.com/in/vedika-amol-gurav-836a46358",
  linkedinText: "linkedin.com/in/vedika-amol-gurav-836a46358",
  github: "https://github.com/en24254406-lgtm",
  githubText: "github.com/en24254406-lgtm",
  archLive: "https://vedika-cpu.github.io/Arch.-Sanjay-Rajendra-Koundarkar",
  archRepo: "https://github.com/vedika-cpu/Arch.-Sanjay-Rajendra-Koundarkar", // <- check this repo link opens
  gramRepo: "https://github.com/en24254406-lgtm/GramSahayak",
};

/* ---------- Fill links and text from CONFIG ---------- */
document.querySelectorAll("[data-href]").forEach((el) => {
  const key = el.dataset.href;
  let value = CONFIG[key] || "#";
  if (key === "email") value = "mailto:" + value;
  if (key === "phone") value = "tel:" + value;
  el.href = value;
});
document.querySelectorAll("[data-text]").forEach((el) => {
  const key = el.dataset.text;
  el.textContent = key === "email" ? CONFIG.email : (CONFIG[key] || "");
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Typed role line ---------- */
const roles = ["Web developer using AI tools", "AI and ML enthusiast", "Internship seeker"];
const typed = document.getElementById("typed");
if (typed) {
  if (reduceMotion) {
    typed.textContent = roles.join(", ");
  } else {
    let r = 0, c = 0, deleting = false;
    (function tick() {
      const word = roles[r];
      typed.textContent = word.slice(0, c);
      if (!deleting && c === word.length) { deleting = true; return setTimeout(tick, 1400); }
      if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; }
      c += deleting ? -1 : 1;
      setTimeout(tick, deleting ? 40 : 85);
    })();
  }
}

/* ---------- Animate SGPA bars when scrolled into view ---------- */
const bars = document.querySelector(".bars");
if (bars) {
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries, obs) => {
      if (entries[0].isIntersecting) { bars.classList.add("show"); obs.disconnect(); }
    }, { threshold: 0.1 }).observe(bars);
  } else {
    bars.classList.add("show");
  }
}

/* ---------- Project card tilt (reacts to the mouse) ---------- */
if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const b = card.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5;
      const y = (e.clientY - b.top) / b.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}

/* ---------- Save as PDF (uses the browser's print dialog) ---------- */
const pdfBtn = document.getElementById("pdfBtn");
if (pdfBtn) pdfBtn.addEventListener("click", () => window.print());

/* ---------- Glitter: twinkling stars + sparkle burst on mouse and touch ---------- */
const canvas = document.getElementById("sparkles");
const ctx = canvas?.getContext("2d");
const COLORS = ["#ffffff", "#4de1ff", "#c04cfd", "#ff5fa2", "#ffb86b"];
let W, H, stars = [], bursts = [];

function resize() {
  const dpr = window.devicePixelRatio || 1;
  W = canvas.width = innerWidth * dpr;
  H = canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  const count = Math.min(140, Math.floor((innerWidth * innerHeight) / 11000));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: (Math.random() * 1.8 + 0.6) * dpr,
    p: Math.random() * Math.PI * 2, s: Math.random() * 0.03 + 0.01,
    vy: (Math.random() * 0.15 + 0.03) * dpr,
    c: COLORS[Math.floor(Math.random() * COLORS.length)],
  }));
}

function diamond(x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x, y - r * 2.2); ctx.lineTo(x + r * 0.7, y);
  ctx.lineTo(x, y + r * 2.2); ctx.lineTo(x - r * 0.7, y);
  ctx.closePath();
  ctx.moveTo(x - r * 2.2, y); ctx.lineTo(x, y + r * 0.7);
  ctx.lineTo(x + r * 2.2, y); ctx.lineTo(x, y - r * 0.7);
  ctx.closePath();
  ctx.fill();
}

function burst(clientX, clientY, n) {
  const dpr = window.devicePixelRatio || 1;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = (Math.random() * 2 + 0.5) * dpr;
    bursts.push({
      x: clientX * dpr, y: clientY * dpr, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.4 * dpr,
      life: 1, r: (Math.random() * 1.6 + 0.8) * dpr, c: COLORS[Math.floor(Math.random() * COLORS.length)],
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  for (const s of stars) {
    s.p += s.s;
    if (!reduceMotion) { s.y += s.vy; if (s.y > H + 10) { s.y = -10; s.x = Math.random() * W; } }
    ctx.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(s.p));
    ctx.fillStyle = s.c;
    diamond(s.x, s.y, s.r);
  }
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx; b.y += b.vy; b.vy += 0.03; b.life -= 0.02;
    if (b.life <= 0) { bursts.splice(i, 1); continue; }
    ctx.globalAlpha = b.life;
    ctx.fillStyle = b.c;
    diamond(b.x, b.y, b.r * b.life + 0.3);
  }
  ctx.globalAlpha = 1;
  if (!reduceMotion) requestAnimationFrame(draw);
}

if (canvas && ctx) {
  resize();
  addEventListener("resize", resize);
  draw();

  if (!reduceMotion) {
    let last = 0;
    addEventListener("mousemove", (e) => {
      const now = performance.now();
      if (now - last > 40) { burst(e.clientX, e.clientY, 2); last = now; }
    });
    addEventListener("pointerdown", (e) => burst(e.clientX, e.clientY, 18));
  }
}

/* ---------- Certificate lightbox (click a certificate to enlarge) ---------- */
const lightbox = document.getElementById("lightbox");
if (lightbox) {
  const lbImg = lightbox.querySelector("img");
  document.querySelectorAll(".cert-open").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      if (!img || !lbImg) return; // certificate image not added yet
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lightbox.hidden = false;
    });
  });
  lightbox.addEventListener("click", () => (lightbox.hidden = true));
  addEventListener("keydown", (e) => { if (e.key === "Escape") lightbox.hidden = true; });
}
