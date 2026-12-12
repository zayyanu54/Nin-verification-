document.addEventListener('DOMContentLoaded', () => {
  // Service cards click
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const service = card.dataset.service;
      const title = card.querySelector('h3').textContent;
      alert(`Opening: ${title}\n\n(This would navigate to the ${service} page)`);
    });
  });

  // My Slips banner
  const slipsBanner = document.querySelector('.my-slips-banner');
  if (slipsBanner) {
    slipsBanner.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Opening My Slips – Download previous NIN/BVN slips (free within 7 days)');
    });
  }

  // Bottom nav
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
    });
  });
});
