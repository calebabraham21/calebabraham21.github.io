// Counts this browser's own visits. Nothing leaves the visitor's computer.
document.addEventListener('DOMContentLoaded', () => {
  const counter = document.querySelector('[data-visits]');
  if (!counter) return;
  try {
    let visits = Number(localStorage.getItem('personal-site-visits')) || 0;
    if (!sessionStorage.getItem('personal-site-visited')) {
      visits += 1;
      localStorage.setItem('personal-site-visits', visits);
      sessionStorage.setItem('personal-site-visited', '1');
    }
    counter.querySelector('output').textContent = String(visits).padStart(6, '0');
    counter.hidden = false;
  } catch {
    // The counter stays hidden when browser storage is unavailable.
  }
});
