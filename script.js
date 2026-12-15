document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('openContactBtn');
  const closeBtn = document.getElementById('closeContactBtn');
  const modal = document.getElementById('contactModal');
  const form = document.getElementById('vipForm');
  const copyBtn = document.getElementById('copyEmailBtn');
  const statusEl = document.getElementById('formStatus');
  const CLUB_EMAIL = 'MVP@noconnect.me';

  const pageShell = document.querySelector('.page-shell');
  let closingTimer;

  function openModal() {
    clearTimeout(closingTimer);
    modal.hidden = false;
    document.documentElement.classList.add('modal-open');
    if (pageShell) pageShell.inert = true;
    modal.querySelector('.modal-card').scrollTop = 0;
    requestAnimationFrame(() => {
      if (!modal.hidden && document.documentElement.classList.contains('modal-open')) {
        modal.classList.add('is-open');
      }
    });
    // Do not open the on-screen keyboard automatically on phones.
    closeBtn.focus({ preventScroll: true });
  }

  function closeModal() {
    clearTimeout(closingTimer);
    modal.classList.remove('is-open');
    document.documentElement.classList.remove('modal-open');
    if (pageShell) pageShell.inert = false;
    const finish = () => {
      modal.hidden = true;
      statusEl.textContent = '';
      openBtn.focus({ preventScroll: true });
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
    else closingTimer = setTimeout(finish, 250);
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'Tab') {
      const controls = modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled])');
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CLUB_EMAIL);
        statusEl.textContent = 'E-mail MVP@noconnect.me byl zkopírován do schránky.';
      } catch {
        statusEl.textContent = 'Kontakt: ' + CLUB_EMAIL;
      }
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      if (!name || !email || !message) {
        statusEl.textContent = 'Vyplňte prosím všechna pole.';
        return;
      }

      const subject = encodeURIComponent('NO CONNECT ME — Žádost (' + name + ')');
      const body = encodeURIComponent(
        'Jméno / Alias: ' + name + '\nKontakt: ' + email + '\n\nZpráva:\n' + message
      );

      statusEl.textContent = 'Otevírám e-mailového klienta pro odeslání na MVP@noconnect.me...';
      window.location.href = 'mailto:' + CLUB_EMAIL + '?subject=' + subject + '&body=' + body;
    });
  }
});
