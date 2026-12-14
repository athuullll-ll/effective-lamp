(() => {
  'use strict';

  const TERMINAL_TABS = {
    overview: [
      { cmd: 'whoami', out: 'athul_krishna // Cybersecurity Student' },
      {
        cmd: 'cat profile.txt',
        out: 'BCA Graduate (2026) | Web App Security & Vulnerability Assessment',
      },
      {
        cmd: 'ls ~/security-tools',
        out: 'burpsuite  nmap  gobuster  nikto  wazuh  splunk  kali-linux',
      },
      {
        cmd: 'status --training',
        out: 'OCSP @ Offenso Hackers Academy [In Progress - 6 Months]',
      },
    ],
    labs: [
      {
        cmd: 'cat labs/platforms.txt',
        out: 'PortSwigger Web Security Academy | Vulnerable Machines',
      },
      {
        cmd: 'cat labs/focus.txt',
        out: 'Web Application Security Testing & Vulnerability Assessment',
      },
      {
        cmd: 'echo $ENVIRONMENT',
        out: 'Controlled security lab environments (Kali Linux)',
      },
    ],
    contact: [
      { cmd: 'echo $EMAIL', out: 'ak1331899@gmail.com' },
      { cmd: 'echo $PHONE', out: '9072450527' },
      { cmd: 'echo $LOCATION', out: 'Eyyal, Kerala, India' },
    ],
  };

  const PROJECTS_DATA = {
    medipaw: {
      title: 'MediPaw \u2013 Veterinary Management System',
      category: 'Full-Stack Web & Mobile Platform',
      description:
        'Developed a web-based and mobile-supported platform for managing pet healthcare, veterinary appointments, grooming services and pharmacy operations.',
      technologies: [
        'Python',
        'Django',
        'HTML',
        'CSS',
        'JavaScript',
        'Bootstrap',
        'Flutter',
        'MySQL',
      ],
      devTools: ['PyCharm', 'Android Studio'],
      features: [
        'User authentication & role-based modules',
        'Appointment booking for veterinary & grooming services',
        'Product management & order tracking',
        'AI-based preliminary disease prediction',
        'Location-based clinic and pharmacy search',
        'Unit, Integration, System and Acceptance Testing',
      ],
    },
    'webapp-sec': {
      title: 'Web Application Security Practice',
      category: 'Security Testing & Lab Research',
      description:
        'Conducted hands-on security testing across PortSwigger Web Security Academy, vulnerable machines and various practice lab platforms within controlled environments.',
      technologies: [
        'Burp Suite',
        'Nmap',
        'Gobuster',
        'Nikto',
        'Kali Linux',
        'Wazuh',
        'Splunk',
      ],
      devTools: ['PortSwigger Web Security Academy', 'Controlled Lab Environments'],
      features: [
        'Hands-on web application security testing across PortSwigger labs',
        'Vulnerability assessment and enumeration on practice machines',
        'HTTP request interception, inspection, and testing with Burp Suite',
        'Directory discovery and web server scanning with Gobuster & Nikto',
        'Network discovery and port scanning using Nmap',
      ],
    },
  };

  /* 1. Network Node Canvas Background */
  function initCanvas() {
    const canvas = document.getElementById('cyber-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const mouse = { x: null, y: null };
    const particles = [];

    const getTargetCount = () => (window.innerWidth < 768 ? 28 : 56);

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = getTargetCount();
      while (particles.length < target) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          radius: Math.random() * 1.7 + 0.9,
          isGreen: Math.random() > 0.5,
        });
      }
      if (particles.length > target) particles.length = target;
    }

    window.addEventListener('resize', resize);
    window.addEventListener(
      'mousemove',
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );
    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isGreen
          ? 'rgba(0, 255, 136, 0.55)'
          : 'rgba(0, 212, 255, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.18;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.isGreen && q.isGreen
                ? `rgba(0, 255, 136, ${alpha})`
                : `rgba(0, 212, 255, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (dist < 170) {
            const alpha = (1 - dist / 170) * 0.32;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(0, 255, 136, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    }

    resize();
    draw();
  }

  /* 2. Interactive Terminal Tabs */
  function initTerminal() {
    const body = document.getElementById('terminal-body');
    const tabs = document.querySelectorAll('[data-terminal-tab]');
    if (!body || !tabs.length) return;

    function renderTab(tabId) {
      const entries = TERMINAL_TABS[tabId] || TERMINAL_TABS.overview;
      body.innerHTML = '';

      entries.forEach((entry, idx) => {
        const block = document.createElement('div');
        block.className = 'terminal-line';
        block.style.animationDelay = `${idx * 60}ms`;

        const cmdRow = document.createElement('div');
        cmdRow.className = 'terminal-cmd';
        const promptSpan = document.createElement('span');
        promptSpan.className = 'terminal-prompt';
        promptSpan.textContent = '$';
        const cmdSpan = document.createElement('span');
        cmdSpan.textContent = entry.cmd;
        cmdRow.append(promptSpan, cmdSpan);

        const outRow = document.createElement('div');
        outRow.className = 'terminal-out';
        outRow.textContent = entry.out;

        block.append(cmdRow, outRow);
        body.appendChild(block);
      });

      const cursorRow = document.createElement('div');
      cursorRow.className = 'terminal-cursor-row';
      cursorRow.innerHTML = '<span>$</span><span class="terminal-cursor" aria-hidden="true"></span>';
      body.appendChild(cursorRow);
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        renderTab(btn.dataset.terminalTab);
      });
    });

    renderTab('overview');
  }

  /* 3. Navbar, Scroll Progress, Active Links & Back-to-Top */
  function initScrollUI() {
    const navbar = document.getElementById('navbar');
    const progress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
    const sectionIds = ['about', 'skills', 'projects', 'certifications', 'education', 'contact'];

    function updateOnScroll() {
      const scrollY = window.scrollY;
      if (navbar) {
        navbar.classList.toggle('is-scrolled', scrollY > 24);
      }

      if (progress) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
        progress.style.transform = `scaleX(${ratio})`;
      }

      if (backToTop) {
        backToTop.classList.toggle('is-visible', scrollY > 420);
      }

      let currentId = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          currentId = id;
        }
      }

      navLinks.forEach((link) => {
        const target = link.getAttribute('href')?.slice(1);
        link.classList.toggle('is-active', target === currentId);
      });
    }

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    updateOnScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* 4. Mobile Navigation Menu */
  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const iconMenu = document.getElementById('icon-menu');
    const iconClose = document.getElementById('icon-close');
    if (!toggleBtn || !menu) return;

    function setOpen(open) {
      menu.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      iconMenu?.classList.toggle('hidden', open);
      iconClose?.classList.toggle('hidden', !open);
    }

    toggleBtn.addEventListener('click', () => {
      setOpen(menu.hidden);
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
  }

  /* 5. Scroll Reveal Observer */
  function initRevealObserver() {
    const elements = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* 6. Skills Category Filter */
  function initSkillFilter() {
    const buttons = document.querySelectorAll('[data-skill-filter]');
    const cards = document.querySelectorAll('[data-skill-cat]');
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.skillFilter;
        buttons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        cards.forEach((card) => {
          const match = filter === 'all' || card.dataset.skillCat === filter;
          card.classList.toggle('hidden', !match);
          if (match) card.classList.add('is-visible');
        });
      });
    });
  }

  /* 7. Project Details Modal */
  function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const panel = document.getElementById('modal-panel');
    const closeBtn = document.getElementById('modal-close');
    const titleEl = document.getElementById('modal-title');
    const catEl = document.getElementById('modal-category');
    const descEl = document.getElementById('modal-desc');
    const featuresEl = document.getElementById('modal-features');
    const techEl = document.getElementById('modal-tech');
    const toolsEl = document.getElementById('modal-tools');
    const triggers = document.querySelectorAll('[data-project-id]');
    if (!modal || !panel) return;

    function openModal(id) {
      const data = PROJECTS_DATA[id];
      if (!data) return;

      catEl.textContent = data.category;
      titleEl.textContent = data.title;
      descEl.textContent = data.description;

      featuresEl.innerHTML = '';
      data.features.forEach((feat) => {
        const li = document.createElement('li');
        li.innerHTML =
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00ff88" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';
        const span = document.createElement('span');
        span.textContent = feat;
        li.appendChild(span);
        featuresEl.appendChild(li);
      });

      techEl.innerHTML = '';
      data.technologies.forEach((tech) => {
        const span = document.createElement('span');
        span.className = 'modal-tag';
        span.textContent = tech;
        techEl.appendChild(span);
      });

      toolsEl.innerHTML = '';
      data.devTools.forEach((tool) => {
        const span = document.createElement('span');
        span.className = 'modal-tag';
        span.textContent = tool;
        toolsEl.appendChild(span);
      });

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.projectId));
    });

    closeBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  /* 8. Contact Copy Buttons & Form Handler */
  function initContact() {
    document.querySelectorAll('[data-copy-value]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const val = btn.dataset.copyValue;
        const copyIcon = btn.querySelector('.copy-icon');
        const checkIcon = btn.querySelector('.check-icon');
        try {
          await navigator.clipboard.writeText(val);
          copyIcon?.classList.add('hidden');
          checkIcon?.classList.remove('hidden');
          setTimeout(() => {
            copyIcon?.classList.remove('hidden');
            checkIcon?.classList.add('hidden');
          }, 2000);
        } catch {
          // Clipboard API unavailable in restricted contexts
        }
      });
    });

    const form = document.getElementById('contact-form');
    const notice = document.getElementById('form-notice');
    const copyDraftBtn = document.getElementById('copy-draft-btn');
    if (!form) return;

    let lastDraft = '';

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subjectInput = form.subject.value.trim();
      const message = form.message.value.trim();

      const subject = encodeURIComponent(subjectInput || `Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      lastDraft = `To: ak1331899@gmail.com\nSubject: ${subjectInput}\nFrom: ${name} (${email})\n\n${message}`;

      window.location.href = `mailto:ak1331899@gmail.com?subject=${subject}&body=${body}`;
      notice?.classList.remove('hidden');
      copyDraftBtn?.classList.remove('hidden');
    });

    copyDraftBtn?.addEventListener('click', async () => {
      if (!lastDraft) return;
      try {
        await navigator.clipboard.writeText(lastDraft);
        copyDraftBtn.textContent = 'Draft Copied!';
        setTimeout(() => {
          copyDraftBtn.textContent = 'Copy Message Text';
        }, 2000);
      } catch {
        // Clipboard API unavailable
      }
    });
  }

  /* 9. Dynamic Copyright Year */
  function initYear() {
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCanvas();
    initTerminal();
    initScrollUI();
    initMobileMenu();
    initRevealObserver();
    initSkillFilter();
    initProjectModal();
    initContact();
    initYear();
  });
})();
