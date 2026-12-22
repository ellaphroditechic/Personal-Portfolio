// ============================================
// Daniella's Space - script.js
// Mobile menu + portfolio filter buttons
// ============================================

// ---- 1. Mobile menu: show/hide links when "Menu" is clicked ----
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('navlinks');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Close the menu after a link is clicked
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// ---- 2. Portfolio filter: All / 3D Models / Product Design / Mechanical ----
const filterButtons = document.querySelectorAll('.filter');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // highlight only the clicked button
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const chosen = btn.dataset.filter; // e.g. "3d model"

    // show or hide each project card
    document.querySelectorAll('#portfolio .card').forEach(card => {
      const tag = card.querySelector('.eyebrow').textContent.toLowerCase();
      const match = chosen === 'all' || tag.includes(chosen);
      card.classList.toggle('hidden', !match);
    });
  });
});