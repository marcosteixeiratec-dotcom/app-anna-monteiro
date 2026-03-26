function setupParticles() {
  tsParticles.load("particles", {
    particles: {
      number: { value: 30 },
      color: { value: "#ffffff" },
      opacity: { value: 0.2 },
      size: { value: 2 },
      move: { enable: true, speed: 0.3 },
      links: {
        enable: true,
        distance: 110,
        opacity: 0.1
      }
    }
  });
}

function setupNavigation() {
  const closeBtn = document.querySelector('.close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      const container = document.querySelector('.container');
      container.style.transform = 'scale(0.95)';
      container.style.opacity = '0';
      setTimeout(() => {
        window.location.href = 'menu.html';
      }, 150);
    });
  }
}

function setupExportButton() {
  const exportBtn = document.getElementById('btn-export');
  if (!exportBtn) return;

  exportBtn.addEventListener('click', () => {
    alert('Relatório exportado com sucesso (simulação).');
  });
}

window.addEventListener('DOMContentLoaded', () => {
  setupParticles();
  setupNavigation();
  setupExportButton();
});