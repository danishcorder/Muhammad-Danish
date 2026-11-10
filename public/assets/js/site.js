(() => {
  const body = document.body;
  const themeToggle = document.getElementById('theme-toggle');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const year = document.getElementById('current-year');

  // Sun and Moon SVG icons
  const sunIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
  const moonIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

  // Theme preference
  const preferred = localStorage.getItem('portfolio-theme');
  if (preferred === 'light') {
    body.classList.add('light-theme');
  } else if (!preferred && window.matchMedia?.('(prefers-color-scheme: light)').matches) {
    body.classList.add('light-theme');
  }

  const syncThemeButton = () => {
    if (!themeToggle) return;
    const isLight = body.classList.contains('light-theme');
    themeToggle.innerHTML = isLight ? moonIcon : sunIcon;
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    themeToggle.setAttribute('title', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  };
  syncThemeButton();

  themeToggle?.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    const isLight = body.classList.contains('light-theme');
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
    syncThemeButton();
  });

  // Mobile nav toggle
  navToggle?.addEventListener('click', () => {
    const open = navLinks?.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(Boolean(open)));
    navToggle.innerHTML = open 
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
  });

  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
      if (navToggle) {
        navToggle.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
      }
    });
  });

  // Dynamic current year
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // Interactive Project Filter (for projects.html)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter') || 'all';
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        projectCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category') || '';
          if (category === 'all' || cardCategory.includes(category)) {
            card.style.display = 'grid';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Project Quick View Modal / Lightbox
  const modal = document.getElementById('project-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalClose = document.getElementById('modal-close');

  const openModal = (imgSrc, title, desc) => {
    if (!modal) return;
    if (modalImg) modalImg.src = imgSrc;
    if (modalTitle) modalTitle.textContent = title;
    if (modalDesc) modalDesc.textContent = desc;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.querySelectorAll('.project-quick-view').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const parentCard = btn.closest('.project-card') || btn.closest('.compact-project-card');
      const img = parentCard?.querySelector('img')?.src;
      const title = parentCard?.querySelector('h2, h3')?.textContent || 'Project Overview';
      const desc = parentCard?.querySelector('.project-facts p, .compact-body p')?.textContent || '';
      if (img) openModal(img, title, desc);
    });
  });

  // Interactive Copy Email button
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  if (copyEmailBtn && copyStatus) {
    copyEmailBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = 'muhammaddanish2327@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyStatus.classList.add('visible');
        copyStatus.textContent = '✓ Copied to clipboard!';
        setTimeout(() => {
          copyStatus.classList.remove('visible');
        }, 2500);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // ==========================================
  // GEMINI AI AGENT: "Danish AI Assistant"
  // ==========================================
  const chatLauncherBtn = document.getElementById('chat-launcher-btn');
  const chatDrawer = document.getElementById('chat-drawer');
  const chatCloseBtn = document.getElementById('chat-close-btn');
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const chatSendBtn = document.getElementById('chat-send-btn');
  const chatTyping = document.getElementById('chat-typing');

  // Maintain conversation history for multi-turn Gemini API
  let conversationHistory = [
    {
      role: 'model',
      content: 'Hello! I am Danish AI, the portfolio assistant for Muhammad Danish. I can tell you all about his machine learning projects, industrial automation work at Masood Spinning Mill, mathematical background, and availability for hire. What would you like to know?'
    }
  ];

  const toggleChatDrawer = () => {
    if (!chatDrawer) return;
    const isOpen = chatDrawer.classList.toggle('open');
    if (isOpen) {
      chatInput?.focus();
      scrollToBottom();
    }
  };

  chatLauncherBtn?.addEventListener('click', toggleChatDrawer);
  chatCloseBtn?.addEventListener('click', () => {
    chatDrawer?.classList.remove('open');
  });

  const scrollToBottom = () => {
    if (chatMessages) {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  };

  const renderMessage = (role, text) => {
    if (!chatMessages) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${role === 'user' ? 'user' : 'bot'}`;
    
    // Basic formatting for bullet points and linebreaks
    const formatted = text
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      
    msgDiv.innerHTML = formatted;
    chatMessages.appendChild(msgDiv);
    scrollToBottom();
  };

  const sendUserMessage = async (messageText) => {
    const text = messageText.trim();
    if (!text) return;

    // Open drawer if not already open
    if (chatDrawer && !chatDrawer.classList.contains('open')) {
      chatDrawer.classList.add('open');
    }

    // Add user message to UI and history
    renderMessage('user', text);
    conversationHistory.push({ role: 'user', content: text });
    if (chatInput) chatInput.value = '';

    // Show typing indicator
    if (chatTyping) {
      chatTyping.classList.add('active');
      chatMessages?.appendChild(chatTyping);
      scrollToBottom();
    }

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversationHistory }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      const reply = data.reply || "I didn't receive an answer. Please try asking again.";

      // Remove typing and render bot response
      if (chatTyping) chatTyping.classList.remove('active');
      renderMessage('model', reply);
      conversationHistory.push({ role: 'model', content: reply });
    } catch (err) {
      console.error('Chat error:', err);
      if (chatTyping) chatTyping.classList.remove('active');
      renderMessage('model', "I apologize, but I couldn't connect right now. You can also reach Danish directly at muhammaddanish2327@gmail.com or via WhatsApp at +92 327 8917466.");
    }
  };

  chatSendBtn?.addEventListener('click', () => {
    if (chatInput) sendUserMessage(chatInput.value);
  });

  chatInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendUserMessage(chatInput.value);
    }
  });

  // Suggestion chips handler (both in chat drawer and hero)
  document.querySelectorAll('.chat-suggestion-chip, .prompt-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const prompt = chip.getAttribute('data-prompt') || chip.textContent;
      sendUserMessage(prompt);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      chatDrawer?.classList.remove('open');
      if (navLinks?.classList.contains('open')) {
        navLinks.classList.remove('open');
        navToggle?.setAttribute('aria-expanded', 'false');
      }
    }
  });
})();
