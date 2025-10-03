// Toggle Menu for Mobile
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Simple contact form alert
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert("Message sent successfully!");
});
