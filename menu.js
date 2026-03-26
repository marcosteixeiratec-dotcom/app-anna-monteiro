const setupParticles = () => {
  tsParticles.load('particles', {
    fullScreen: { enable: false },
    fpsLimit: 60,
    particles: {
      number: { value: 52, density: { enable: true, area: 900 } },
      color: { value: '#ffffff' },
      opacity: { value: 0.24, anim: { enable: true, speed: 0.5, minimumValue: 0.05 } },
      size: { value: { min: 1.5, max: 2.8 } },
      links: { enable: true, distance: 120, color: '#ffffff', opacity: 0.1, width: 1 },
      move: { enable: true, speed: 0.6, direction: 'none', outModes: { default: 'out' } }
    }
  });
};

const setupNavigation = () => {
  const cards = document.querySelectorAll('.card');
  cards.forEach((card) => {
    card.addEventListener('click', async () => {
      const link = card.dataset.link;
      if (!link) return;

      card.classList.add('active');
      await new Promise((resolve) => setTimeout(resolve, 120));
      window.location.href = link;
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        card.click();
      }
    });
  });
};

// LOGOUT COM SUPABASE
const setupLogout = () => {
  const logoutButton = document.querySelector('.logout');
  if (!logoutButton) return;

  logoutButton.addEventListener('click', async () => {
    try {
      // Logout no Supabase
      await db.logout();
      console.log('Logout realizado com sucesso');
    } catch (err) {
      console.error('Erro no logout:', err);
    } finally {
      // Redirecionar para login independente do resultado
      window.location.href = 'index.html';
    }
  });
};

// Verificar autenticação ao carregar a página
const checkAuth = async () => {
  try {
    const user = await db.getCurrentUser();
    if (!user) {
      // Não está logado, redirecionar para login
      console.log('Usuário não autenticado, redirecionando...');
      window.location.href = 'index.html';
    } else {
      console.log('Usuário autenticado:', user.email);
    }
  } catch (err) {
    console.error('Erro ao verificar autenticação:', err);
    window.location.href = 'index.html';
  }
};

window.addEventListener('DOMContentLoaded', async () => {
  // Verificar se está logado antes de carregar a página
  await checkAuth();
  
  setupParticles();
  setupNavigation();
  setupLogout();
});