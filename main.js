// Main JavaScript for interactivity + transaction persistence

document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  const navLinks = document.querySelectorAll('.nav-link');
  const yearEl = document.getElementById('year');
  yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  navToggle?.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true' || false;
    this.setAttribute('aria-expanded', !expanded);
    navList.classList.toggle('open');
  });

  // Close mobile menu when link clicked
  navLinks.forEach(link => link.addEventListener('click', () => {
    navList.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  }));

  // Smooth scroll with offset (for sticky navbar)
  function scrollToHash(hash) {
    const el = document.querySelector(hash);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset;
    const offset = document.querySelector('.site-header')?.offsetHeight || 70;
    window.scrollTo({ top: top - offset - 12, behavior: 'smooth' });
  }

  // Update active link while scrolling
  const sections = document.querySelectorAll('main section[id]');
  const observerActive = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (entry.isIntersecting) {
        navLinks.forEach(n => n.classList.remove('active'));
        navLink?.classList.add('active');
      }
    });
  }, { root: null, threshold: 0.45 });

  sections.forEach(s => observerActive.observe(s));

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { root: null, threshold: 0.12 });
  reveals.forEach(r => obs.observe(r));

  // Transactions storage helpers
  const TX_KEY = 'nasa_transactions';
  function loadTx() {
    try {
      const raw = localStorage.getItem(TX_KEY) || '[]';
      return JSON.parse(raw);
    } catch (e) {
      return [];
    }
  }
  function saveTx(list) {
    localStorage.setItem(TX_KEY, JSON.stringify(list));
  }
  function addTransaction(tx) {
    const list = loadTx();
    list.unshift(tx); // newest first
    saveTx(list);
  }

  // Buy buttons: prefill productInterest and scroll to contact
  const buyBtns = document.querySelectorAll('.btn-buy');
  const productInterest = document.getElementById('productInterest');
  buyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productName = btn.getAttribute('data-product') || '';
      if (productInterest) productInterest.value = productName;
      const contact = document.getElementById('contact');
      if (contact) {
        scrollToHash('#contact');
        const formCard = document.querySelector('.contact-form-card');
        formCard?.animate([{ boxShadow: '0 0 0 rgba(15,157,88,0.0)' }, { boxShadow: '0 12px 36px rgba(15,157,88,0.12)' }, { boxShadow: '0 0 0 rgba(15,157,88,0.0)' }], { duration: 800 });
      }
    });
  });

  // Simple form handling (client-side demo) -> save transaction
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  form?.addEventListener('submit', function (ev) {
    ev.preventDefault();
    const name = document.getElementById('name').value.trim();
    const contactInfo = document.getElementById('contactInfo').value.trim();
    const message = document.getElementById('message').value.trim();
    const product = document.getElementById('productInterest').value || '';

    if (!name || !contactInfo) {
      formMsg.textContent = 'Mohon lengkapi nama dan kontak.';
      formMsg.style.color = 'crimson';
      return;
    }

    const tx = {
      id: 'tx_' + Date.now(),
      name,
      contactInfo,
      message,
      product,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    addTransaction(tx);

    // Simulate submission feedback
    formMsg.style.color = 'var(--green-dark)';
    formMsg.textContent = 'Terima kasih! Pesanan/pertanyaan Anda telah diterima. Nomor transaksi: ' + tx.id;
    form.reset();
    if (productInterest) productInterest.value = '';

    setTimeout(() => formMsg.textContent = '', 8000);
  });

  // Handle anchor links that may be clicked from outside (account for offset)
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        scrollToHash(href);
      }
    });
  });

  // expose tx helpers for admin page (optional)
  window.NASATransactions = { loadTx, saveTx, addTransaction };

});