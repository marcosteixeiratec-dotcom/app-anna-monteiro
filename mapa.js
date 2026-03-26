function setupParticles() {
  tsParticles.load("particles", {
    particles: {
      number: { value: 25 },
      color: { value: "#ffffff" },
      opacity: { value: 0.2 },
      size: { value: 2 },
      move: { enable: true, speed: 0.3 },
      links: {
        enable: true,
        distance: 120,
        opacity: 0.08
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
      }, 170);
    });
  }
}

function setupSearch() {
  const btnSearch = document.getElementById('btn-search');
  const inputSearch = document.getElementById('search-location');

  if (!btnSearch || !inputSearch) return;

  btnSearch.addEventListener('click', () => {
    const term = inputSearch.value.trim();
    if (!term) {
      alert('Digite um hospital ou paciente para buscar.');
      return;
    }

    alert('Busca por "' + term + '" realizada (simulação).');
  });
}

window.addEventListener('DOMContentLoaded', () => {
  setupParticles();
  setupNavigation();
  setupSearch();
});