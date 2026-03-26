// Initialize particles background
function setupParticles() {
  tsParticles.load("particles", {
    particles: {
      number: { value: 40 },
      color: { value: "#ffffff" },
      opacity: { value: 0.2 },
      size: { value: 2 },
      move: { enable: true, speed: 0.4 },
      links: {
        enable: true,
        distance: 120,
        opacity: 0.1
      }
    }
  });
}

// Setup navigation
function setupNavigation() {
  const closeBtn = document.querySelector('.close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      // Smooth exit animation
      const container = document.querySelector('.container');
      container.style.transform = 'scale(0.9)';
      container.style.opacity = '0';

      setTimeout(() => {
        window.location.href = 'menu.html';
      }, 200);
    });
  }
}

// Setup item interactions
function setupItemInteractions() {
  const items = document.querySelectorAll('.item');

  items.forEach(item => {
    // Hover effects
    item.addEventListener('mouseenter', () => {
      item.style.transform = 'scale(1.02)';
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform = 'scale(1)';
    });

    // Click on item (optional - could expand details)
    item.addEventListener('click', (e) => {
      // Don't trigger if clicking on button
      if (e.target.classList.contains('btn-small')) return;

      // Add click animation
      item.style.transform = 'scale(0.98)';
      setTimeout(() => {
        item.style.transform = 'scale(1)';
      }, 120);
    });
  });
}

// Setup button interactions
function setupButtonInteractions() {
  const buttons = document.querySelectorAll('.btn-small');

  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      // Add click animation
      btn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        btn.style.transform = 'scale(1)';
      }, 120);

      // Smooth transition animation
      const container = document.querySelector('.container');
      container.style.transform = 'scale(0.9)';
      container.style.opacity = '0';

      setTimeout(() => {
        // In a real app, this would pass the actual record ID
        window.location.href = 'consultar.html';
      }, 200);
    });
  });

  // Refresh button
  const refreshBtn = document.querySelector('.refresh');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      // Add rotation animation to icon
      const icon = refreshBtn.querySelector('i');
      if (icon) {
        icon.style.transform = 'rotate(360deg)';
        setTimeout(() => {
          icon.style.transform = 'rotate(0deg)';
        }, 500);
      }

      // In a real app, this would refresh data from server
      console.log('Refreshing data...');
      // Simulate loading
      setTimeout(() => {
        alert('Dados atualizados com sucesso!');
      }, 500);
    });
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  setupParticles();
  setupNavigation();
  setupItemInteractions();
  setupButtonInteractions();
});