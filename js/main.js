document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item[data-target]');
  const sections = document.querySelectorAll('.page-section[id]');
  const copyButtons = document.querySelectorAll('.copy-discord');

  // Highlight active navigation link based on scroll position (homepage)
  const setActiveNav = (id) => {
    navItems.forEach((item) => {
      item.classList.toggle('active', item.dataset.target === id);
    });
  };

  if (navItems.length && sections.length) {
    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -55% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('id');
          setActiveNav(sectionId);
          history.replaceState(null, '', `#${sectionId}`);
          // Let analytics.js (and anything else) know which section is active
          document.dispatchEvent(
            new CustomEvent('section:active', { detail: sectionId })
          );
        }
      });
    }, observerOptions);

    sections.forEach((section) => sectionObserver.observe(section));

    navItems.forEach((item) => {
      item.addEventListener('click', () => {
        setActiveNav(item.dataset.target);
      });
    });
  }

  // Copy to clipboard with feedback (used where copy buttons exist)
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.dataset.copy;
      const statusLabel = btn.querySelector('.copy-status');

      try {
        await navigator.clipboard.writeText(textToCopy);
        if (statusLabel) {
          const original = statusLabel.textContent;
          statusLabel.textContent = 'Copied!';
          setTimeout(() => {
            statusLabel.textContent = original;
          }, 2000);
        }
        btn.setAttribute('aria-label', 'Copied');
        setTimeout(() => btn.setAttribute('aria-label', 'Copy to clipboard'), 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    });
  });
});
