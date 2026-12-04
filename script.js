document.addEventListener('DOMContentLoaded', () => {
  const authFullscreen = document.getElementById('authFullscreen');
  const websiteWrapper = document.getElementById('websiteWrapper');
  const authForm = document.getElementById('authForm');
  const authTitle = document.getElementById('authTitle');
  const authDesc = document.getElementById('authDesc');
  const nameGroup = document.getElementById('nameGroup');
  const levelGroup = document.getElementById('levelGroup');
  const authSubmitBtn = document.getElementById('authSubmitBtn');
  const switchBtn = document.getElementById('switchBtn');
  const switchText = document.getElementById('switchText');
  const userGreeting = document.getElementById('userGreeting');
  const logoutBtn = document.getElementById('logoutBtn');
  const footerLogout = document.getElementById('footerLogout');
  const toast = document.getElementById('toast');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  let isSignupMode = true;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

  if (switchBtn) {
    switchBtn.addEventListener('click', () => {
      isSignupMode = !isSignupMode;
      if (isSignupMode) {
        authTitle.textContent = 'Start your journey.';
        authDesc.textContent = 'Create an account or log in to access the learning platform.';
        nameGroup.style.display = 'flex';
        levelGroup.style.display = 'flex';
        authSubmitBtn.textContent = 'Create my account →';
        switchText.textContent = 'Already have an account?';
        switchBtn.textContent = 'Log in';
      } else {
        authTitle.textContent = 'Welcome back.';
        authDesc.textContent = 'Log in to continue your daily English streak.';
        nameGroup.style.display = 'none';
        levelGroup.style.display = 'none';
        authSubmitBtn.textContent = 'Log in →';
        switchText.textContent = 'New to RESET?';
        switchBtn.textContent = 'Create account';
      }
    });
  }

  if (authForm) {
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('fullName').value.trim();
      const displayName = isSignupMode && nameInput ? nameInput : 'Learner';

      authFullscreen.classList.add('hidden');
      websiteWrapper.classList.add('visible');

      if (userGreeting) {
        userGreeting.textContent = `Hello, ${displayName}! ☺`;
      }
      showToast(isSignupMode ? '🎉 Account created successfully! Welcome to RESET.' : '👋 Welcome back to the inner interface!');
    });
  }

  [logoutBtn, footerLogout].forEach(btn => {
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        websiteWrapper.classList.remove('visible');
        authFullscreen.classList.remove('hidden');
        authForm.reset();
        showToast('🔒 Logged out successfully.');
      });
    }
  });

  ['heroLesson', 'dashLesson', 'dashboardDemo', 'heroStart', 'ctaStart'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('🚀 Loading interactive learning module...');
    });
  });

  document.querySelectorAll('.course-open').forEach(btn => {
    btn.addEventListener('click', () => {
      const course = btn.getAttribute('data-course') || 'course';
      showToast(`📘 Opening ${course.toUpperCase()} learning path...`);
    });
  });

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
  }
});