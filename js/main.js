const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-toggle__icon');

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeIcon.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

document.querySelectorAll('.accordion__header').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const content = button.nextElementSibling;
    const isOpen = button.classList.contains('active');

    document.querySelectorAll('.accordion__header').forEach(btn => {
      btn.classList.remove('active');
      btn.nextElementSibling.style.maxHeight = null;
    });

    if (!isOpen) {
      button.classList.add('active');
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });
});

const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  let isValid = true;

  const name = form.name;
  const nameError = name.nextElementSibling;
  if (name.value.trim().length < 2) {
    nameError.textContent = 'Введите имя (минимум 2 символа)';
    isValid = false;
  } else {
    nameError.textContent = '';
  }

  const email = form.email;
  const emailError = email.nextElementSibling;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    emailError.textContent = 'Введите корректный email';
    isValid = false;
  } else {
    emailError.textContent = '';
  }

  const message = form.message;
  const messageError = message.nextElementSibling;
  if (message.value.trim().length < 10) {
    messageError.textContent = 'Сообщение слишком короткое';
    isValid = false;
  } else {
    messageError.textContent = '';
  }

  if (isValid) {
    formStatus.textContent = 'Сообщение успешно отправлено! (это демо)';
    formStatus.className = 'form-status success';
    form.reset();

    setTimeout(() => {
      formStatus.textContent = '';
    }, 4000);
  } else {
    formStatus.textContent = 'Пожалуйста, исправьте ошибки в форме';
    formStatus.className = 'form-status error';
  }
});