import './style.css';

// Countdown Timer Logic
function initCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minsEl = document.getElementById('mins');
  const secsEl = document.getElementById('secs');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  // Set next match to 2 days, 14 hours from now for the prototype
  const nextMatchDate = new Date();
  nextMatchDate.setDate(nextMatchDate.getDate() + 2);
  nextMatchDate.setHours(nextMatchDate.getHours() + 14);

  function updateTimer() {
    const now = new Date();
    const diff = nextMatchDate - now;

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = d < 10 ? '0' + d : d;
    hoursEl.textContent = h < 10 ? '0' + h : h;
    minsEl.textContent = m < 10 ? '0' + m : m;
    secsEl.textContent = s < 10 ? '0' + s : s;
  }

  setInterval(updateTimer, 1000);
  updateTimer();
}

// Navbar Scroll Effect
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(3, 70, 148, 0.95)';
      navbar.style.padding = '0.5rem 0';
    } else {
      navbar.style.background = 'rgba(3, 70, 148, 0.8)';
      navbar.style.padding = '1rem 0';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initNavbar();
});
