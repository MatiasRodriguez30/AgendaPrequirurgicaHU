// ============================================================
// APP.JS — Login Logic — Agenda Prequirúrgica HU
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const togglePassword = document.getElementById('togglePassword');
  const errorMessage = document.getElementById('errorMessage');
  const loginBtn = document.getElementById('loginBtn');

  // Toggle password visibility
  togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    const icon = togglePassword.querySelector('i');
    icon.classList.toggle('bi-eye');
    icon.classList.toggle('bi-eye-slash');
  });

  // Handle login
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Reset error
    errorMessage.classList.add('hidden');

    // Validate
    if (!username || !password) {
      showError('Por favor completá ambos campos.');
      return;
    }

    // Show loading state
    loginBtn.disabled = true;
    loginBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Ingresando...
    `;

    // Simulate network delay
    setTimeout(() => {
      if (username === MOCK_USER.username && password === MOCK_USER.password) {
        // Success — save session and redirect
        sessionStorage.setItem('hu_user', JSON.stringify({
          fullName: MOCK_USER.fullName,
          role: MOCK_USER.role,
          loginTime: new Date().toISOString()
        }));

        // Animate out
        document.querySelector('.login-card').style.transform = 'scale(0.95)';
        document.querySelector('.login-card').style.opacity = '0';

        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 300);
      } else {
        showError('Usuario o contraseña incorrectos. Intentá de nuevo.');
        loginBtn.disabled = false;
        loginBtn.innerHTML = 'Iniciar sesión';

        // Shake animation
        form.classList.add('animate-shake');
        setTimeout(() => form.classList.remove('animate-shake'), 500);
      }
    }, 1200);
  });

  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    errorMessage.classList.add('animate-fade-in');
  }

  // Focus first input on load
  usernameInput.focus();
});
