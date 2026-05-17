const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Dark Mode Toggle

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-theme');

  if(body.classList.contains('dark-theme')) {
    themeToggle.textContent = '';
  } else {
    themeToggle.textContent = '';
  }
});

// Mobile Menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});