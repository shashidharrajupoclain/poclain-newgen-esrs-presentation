/* ============================================================
   NEW!GEN 2030 × CSR — GSAP Animations (Reversible & Accessible)
   ============================================================ */
(function() {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dur = reducedMotion ? 0.1 : 0.45;
  var stagger = reducedMotion ? 0.01 : 0.05;

  // Cache timelines per slide for reversible playback
  var slideTimelines = {};

  function createSlideTimeline(slideIndex) {
    var slides = document.querySelectorAll('.slide');
    var slide = slides[slideIndex];
    if (!slide || !window.gsap) return null;

    var tl = window.gsap.timeline({
      paused: true,
      onComplete: function() {
        // Clear transform and opacity to ensure pure natural CSS layout with zero residual state
        window.gsap.set(slide.querySelectorAll('.glass-card, .glass-card-sm, .kpi-card, .timeline-segment, .section-heading, .callout, .chip, .badge'), {
          clearProps: 'transform,opacity'
        });
      }
    });

    var title = slide.querySelector('.slide-title, .title-main');
    var subtitle = slide.querySelector('.slide-subtitle, .title-meta');
    var disclaimer = slide.querySelector('.disclaimer-chip');
    var presenter = slide.querySelector('.title-presenter');
    var cards = slide.querySelectorAll('.glass-card, .glass-card-sm');
    var headings = slide.querySelectorAll('.section-heading');
    var chips = slide.querySelectorAll('.chip');
    var kpis = slide.querySelectorAll('.kpi-card');
    var lists = slide.querySelectorAll('.compact-list li, .gap-list li, .decision-list li');
    var badges = slide.querySelectorAll('.badge');
    var callouts = slide.querySelectorAll('.callout');
    var timelines = slide.querySelectorAll('.timeline-segment');

    if (disclaimer) {
      tl.from(disclaimer, {
        y: -10, opacity: 0, duration: dur * 0.8, ease: 'power2.out'
      }, 0);
    }

    if (title) {
      tl.from(title, {
        y: reducedMotion ? 0 : 20, opacity: 0, duration: dur, ease: 'power3.out'
      }, 0.04);
    }

    if (subtitle) {
      tl.from(subtitle, {
        y: reducedMotion ? 0 : 12, opacity: 0, duration: dur, ease: 'power3.out'
      }, 0.08);
    }

    if (presenter) {
      tl.from(presenter, {
        y: reducedMotion ? 0 : 10, opacity: 0, duration: dur * 0.8, ease: 'power2.out'
      }, 0.12);
    }

    if (headings.length) {
      tl.from(headings, {
        y: reducedMotion ? 0 : 12, opacity: 0, duration: dur * 0.8, ease: 'power2.out'
      }, 0.1);
    }

    if (cards.length) {
      tl.from(cards, {
        y: reducedMotion ? 0 : 16, opacity: 0, duration: dur, stagger: stagger, ease: 'power3.out'
      }, 0.12);
    }

    if (lists.length) {
      tl.from(lists, {
        x: reducedMotion ? 0 : -8, opacity: 0, duration: dur * 0.6, stagger: stagger * 0.3, ease: 'power2.out'
      }, 0.18);
    }

    if (kpis.length) {
      tl.from(kpis, {
        y: reducedMotion ? 0 : 14, opacity: 0, duration: dur, stagger: stagger, ease: 'power3.out'
      }, 0.15);
    }

    if (chips.length) {
      tl.fromTo(chips,
        { scale: reducedMotion ? 1 : 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: dur * 0.45, stagger: stagger * 0.2, ease: 'power2.out' },
        0.22
      );
    }

    if (badges.length) {
      tl.fromTo(badges,
        { scale: reducedMotion ? 1 : 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: dur * 0.45, stagger: stagger * 0.2, ease: 'power2.out' },
        0.25
      );
    }

    if (callouts.length) {
      tl.from(callouts, {
        y: reducedMotion ? 0 : 10, opacity: 0, duration: dur, ease: 'power2.out'
      }, 0.28);
    }

    if (timelines.length) {
      tl.from(timelines, {
        y: reducedMotion ? 0 : 14, opacity: 0, duration: dur, stagger: stagger * 1.2, ease: 'power3.out'
      }, 0.22);
    }

    return tl;
  }

  // Animated KPI number count-ups
  function animateCounters(slideEl) {
    if (!window.gsap) return;
    var counters = slideEl.querySelectorAll('[data-count-to]');
    counters.forEach(function(el) {
      var target = parseFloat(el.getAttribute('data-count-to'));
      var prefix = el.getAttribute('data-count-prefix') || '';
      var suffix = el.getAttribute('data-count-suffix') || '';
      var decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
      var obj = { val: 0 };

      window.gsap.to(obj, {
        val: target,
        duration: reducedMotion ? 0.15 : 1.3,
        ease: 'power2.out',
        onUpdate: function() {
          el.textContent = prefix + (decimals > 0
            ? obj.val.toFixed(decimals)
            : Math.round(obj.val).toLocaleString()) + suffix;
        }
      });
    });
  }

  // Slide navigation event bindings
  document.addEventListener('slide-enter', function(e) {
    var idx = e.detail.index;

    if (!slideTimelines[idx]) {
      slideTimelines[idx] = createSlideTimeline(idx);
    }

    var tl = slideTimelines[idx];
    if (tl) {
      tl.reversed(false).restart();
    }

    var slides = document.querySelectorAll('.slide');
    if (slides[idx]) {
      animateCounters(slides[idx]);
    }
  });

  document.addEventListener('slide-leave', function(e) {
    var idx = e.detail.index;
    var tl = slideTimelines[idx];
    if (tl) {
      tl.reverse();
    }
  });

})();
