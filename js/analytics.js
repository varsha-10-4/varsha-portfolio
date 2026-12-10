/**
 * Behaviour analytics for the portfolio (Microsoft Clarity).
 *
 * Every signal funnels through `track()`, which is the only place that knows
 * about Clarity. Swapping providers later means changing `track()` plus the
 * tag in each page's <head> — no event logic has to be rewritten.
 *
 * The Clarity tag is skipped on file:// and localhost (see index.html), so
 * `window.clarity` is undefined there and every call below is a no-op.
 */
(() => {
  'use strict';

  const track = (eventName, tags) => {
    if (typeof window.clarity !== 'function') return;

    window.clarity('event', eventName);

    if (!tags) return;
    Object.entries(tags).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') return;
      window.clarity('set', key, String(value));
    });
  };

  /* ------------------------------------------------------------------ *
   * Section reach (homepage)
   * main.js already watches the sections for the active-nav highlight and
   * re-broadcasts the result, so no second IntersectionObserver is needed.
   * ------------------------------------------------------------------ */
  const seenSections = new Set();

  document.addEventListener('section:active', (event) => {
    const section = event.detail;
    if (!section || seenSections.has(section)) return;

    seenSections.add(section);
    track('section_view', { section_reached: section });
  });

  /* ------------------------------------------------------------------ *
   * Contact / outbound / download / case-study clicks
   * ------------------------------------------------------------------ */
  const trackLinkClick = (link) => {
    const href = link.getAttribute('href') || '';

    if (href.startsWith('mailto:')) {
      track('email_click');
      return;
    }

    if (/linkedin\.com/i.test(href)) {
      track('linkedin_click');
      return;
    }

    if (/\.pdf(?:[?#]|$)/i.test(href)) {
      track('resume_view');
      return;
    }

    const caseStudy = href.match(/case-studies\/([^/?#]+)/i);
    if (caseStudy) track('case_study_open', { case_study: caseStudy[1] });
  };

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const link = target ? target.closest('a[href]') : null;
    if (link) trackLinkClick(link);
  });

  /* ------------------------------------------------------------------ *
   * Case study demo video
   * Clarity's built-in video engagement only covers YouTube embeds, so a
   * native <video> needs its own start/quartile listeners.
   * ------------------------------------------------------------------ */
  const MILESTONES = [25, 50, 75, 100];

  document.querySelectorAll('video').forEach((video) => {
    const label = video.dataset.analyticsLabel || 'video';
    const milestones = new Set();
    let started = false;

    video.addEventListener('play', () => {
      if (started) return;
      started = true;
      track('video_start', { video: label });
    });

    video.addEventListener('timeupdate', () => {
      if (!started || !video.duration) return;

      const percent = (video.currentTime / video.duration) * 100;

      MILESTONES.forEach((milestone) => {
        if (percent < milestone || milestones.has(milestone)) return;
        milestones.add(milestone);
        track(`video_${milestone}`);
      });
    });
  });
})();
