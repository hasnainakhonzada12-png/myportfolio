// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Typing effect in the hero
const phrases = ["fast websites.", "clean interfaces.", "useful web apps."];
const typed = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let p = 0, c = 0, deleting = false;

function type() {
  const word = phrases[p];
  typed.textContent = word.slice(0, c);
  if (!deleting && c === word.length) { deleting = true; return setTimeout(type, 1500); }
  if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; }
  c += deleting ? -1 : 1;
  setTimeout(type, deleting ? 40 : 80);
}
if (reduceMotion) typed.textContent = phrases[0]; else type();

// Theme toggle (remembers choice when storage is available)
const root = document.documentElement;
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  else if (matchMedia("(prefers-color-scheme: dark)").matches) root.dataset.theme = "dark";
} catch (e) {}
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", e => {
  if (e.target.tagName === "A") { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }
});

// Project filters
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  projects.forEach(card => {
    card.classList.toggle("hidden", btn.dataset.filter !== "all" && card.dataset.type !== btn.dataset.filter);
  });
}));

// Contact form validation (replace with a real backend or a service like Formspree)
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll("[required]").forEach(field => {
    const bad = !field.value.trim() || (field.type === "email" && !/^\S+@\S+\.\S+$/.test(field.value));
    field.classList.toggle("invalid", bad);
    if (bad) valid = false;
  });
  if (!valid) { status.textContent = "Please fill in every field with valid details."; return; }
  status.textContent = "Thanks! Your message is ready to send once you connect a backend.";
  form.reset();
});