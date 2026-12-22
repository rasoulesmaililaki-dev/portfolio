(() => {
  const welcome = document.getElementById('welcomeScreen');
  const enterButton = document.getElementById('enterSite');
  const site = document.getElementById('siteShell');
  const languageButton = document.getElementById('languageToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navigation = document.getElementById('navigation');
  const form = document.getElementById('contactForm');
  const phoneNumber = '989372654035';

  function setLanguage(language) {
    const isEnglish = language === 'en';
    document.documentElement.lang = isEnglish ? 'en' : 'fa';
    document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
    document.body.dir = isEnglish ? 'ltr' : 'rtl';
    document.title = isEnglish ? 'RASOUL DIGITAL | Digital Design & Development' : 'RASOUL DIGITAL | طراحی و توسعه دیجیتال';

    document.querySelectorAll('[data-fa][data-en]').forEach((element) => {
      element.innerHTML = isEnglish ? element.dataset.en : element.dataset.fa;
    });
    document.querySelectorAll('[data-placeholder-fa][data-placeholder-en]').forEach((element) => {
      element.placeholder = isEnglish ? element.dataset.placeholderEn : element.dataset.placeholderFa;
    });
    languageButton.textContent = isEnglish ? 'FA' : 'EN';
    languageButton.setAttribute('aria-label', isEnglish ? 'Switch to Persian' : 'Switch to English');
    localStorage.setItem('rasoul-language', language);
  }

  const savedLanguage = localStorage.getItem('rasoul-language');
  setLanguage(savedLanguage === 'en' ? 'en' : 'fa');

  function enterWebsite() {
    welcome.classList.add('leaving');
    site.inert = false;
    site.classList.add('site-visible');
    document.body.classList.add('site-open');
    window.setTimeout(() => {
      welcome.hidden = true;
      document.getElementById('home').setAttribute('tabindex', '-1');
      document.getElementById('home').focus({ preventScroll: true });
    }, 900);
  }
  enterButton.addEventListener('click', enterWebsite);

  languageButton.addEventListener('click', () => {
    setLanguage(document.documentElement.lang === 'fa' ? 'en' : 'fa');
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const english = document.documentElement.lang === 'en';
    const name = data.get('name').trim();
    const email = data.get('email').trim();
    const service = data.get('service');
    const message = data.get('message').trim();
    const heading = english ? 'New project request — RASOUL DIGITAL' : 'درخواست همکاری جدید — RASOUL DIGITAL';
    const body = english
      ? `Name: ${name}\nEmail: ${email}\nService: ${service}\nProject details: ${message}`
      : `نام: ${name}\nایمیل: ${email}\nخدمت موردنیاز: ${service}\nتوضیحات پروژه: ${message}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(`${heading}\n\n${body}`)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  const glow = document.querySelector('.cursor-glow');
  if (glow && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }
})();
