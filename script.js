const form = document.getElementById("form");
const emailInput = form.querySelector('#email');
const passwordInput = form.querySelector('#password');
const showPasswordCheckbox = document.getElementById('show-password');
const messageContainer = document.getElementById('login-message');

showPasswordCheckbox.addEventListener('change', () => {
  passwordInput.type = showPasswordCheckbox.checked ? 'text' : 'password';
});

function showMessage(text, isError = false) {
  messageContainer.textContent = text;
  messageContainer.style.color = isError ? '#ffb3c6' : '#bdf3ff';
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// LOGIN COM SUPABASE
form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    showMessage('Por favor preencha todos os campos.', true);
    return;
  }

  if (!isValidEmail(email)) {
    showMessage('Email inválido. Verifique o formato.', true);
    emailInput.focus();
    return;
  }

  showMessage('Acessando sistema...');

  try {
    // Usar o Supabase para login
    const { data, error } = await db.login(email, password);
    
    if (error) {
      showMessage('Email ou senha incorretos.', true);
      console.error('Erro de login:', error);
      return;
    }

    showMessage('Login bem-sucedido! Redirecionando...');
    
    // Redirecionar para o menu após login bem-sucedido
    setTimeout(() => {
      window.location.href = 'menu.html';
    }, 1000);
    
  } catch (err) {
    showMessage('Erro ao conectar com o servidor.', true);
    console.error('Erro:', err);
  }
});

// Verificar se já está logado ao carregar a página
window.addEventListener('DOMContentLoaded', async () => {
  // Configurar partículas
  tsParticles.load('particles', {
    background: { color: 'transparent' },
    fpsLimit: 60,
    particles: {
      number: { value: 55, density: { enable: true, area: 900 } },
      color: { value: '#ffffff' },
      opacity: { value: 0.22 },
      size: { value: 2.5 },
      move: { enable: true, speed: 0.7, direction: 'none', outModes: 'out' },
      links: { enable: true, distance: 130, color: '#ffffff', opacity: 0.11, width: 1 }
    }
  });

  // Verificar se usuário já está autenticado
  try {
    const user = await db.getCurrentUser();
    if (user) {
      // Já está logado, redirecionar para o menu
      window.location.href = 'menu.html';
    }
  } catch (err) {
    // Usuário não está logado, fica na página de login
    console.log('Usuário não autenticado');
  }
});