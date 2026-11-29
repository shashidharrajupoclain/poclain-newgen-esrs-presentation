/* ============================================================
   NEW!GEN 2030 × CSR — Navigation & Presenter Engine
   Offline, Vanilla JS, Zero CORS, Keyboard, Touch, Presenter Modes
   ============================================================ */
(function() {
  'use strict';

  var TOTAL_SLIDES = 7;
  var currentSlide = 0;
  var isTransitioning = false;
  var notesVisible = false;
  var overviewVisible = false;
  var blackoutVisible = false;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scale 1920x1080 container to current viewport with exact aspect ratio
  function scaleViewport() {
    var container = document.getElementById('slide-container');
    if (!container) return;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var scaleX = vw / 1920;
    var scaleY = vh / 1080;
    var scale = Math.min(scaleX, scaleY);
    container.style.transform = 'scale(' + scale + ')';
  }

  // Slide transition function
  function goToSlide(index, direction) {
    if (index < 0 || index >= TOTAL_SLIDES || index === currentSlide || isTransitioning) return;
    isTransitioning = true;
    direction = direction || (index > currentSlide ? 1 : -1);

    var slides = document.querySelectorAll('.slide');
    var oldSlide = slides[currentSlide];
    var newSlide = slides[index];

    // Fire leave event on old slide
    var leaveEvt = new CustomEvent('slide-leave', {
      detail: { index: currentSlide, direction: direction }
    });
    document.dispatchEvent(leaveEvt);

    if (window.gsap) {
      // Animate out old slide
      window.gsap.to(oldSlide, {
        opacity: 0,
        duration: reducedMotion ? 0.1 : 0.35,
        ease: 'power2.inOut',
        onComplete: function() {
          oldSlide.classList.remove('active');
        }
      });

      // Show and animate in new slide
      newSlide.classList.add('active');
      newSlide.style.opacity = '0';
      window.gsap.to(newSlide, {
        opacity: 1,
        duration: reducedMotion ? 0.1 : 0.35,
        ease: 'power2.inOut',
        delay: reducedMotion ? 0.05 : 0.1,
        onComplete: function() {
          currentSlide = index;
          isTransitioning = false;
          updateUI();
          // Fire enter event on new slide
          var enterEvt = new CustomEvent('slide-enter', {
            detail: { index: index, direction: direction }
          });
          document.dispatchEvent(enterEvt);
        }
      });
    } else {
      oldSlide.classList.remove('active');
      oldSlide.style.opacity = '0';
      newSlide.classList.add('active');
      newSlide.style.opacity = '1';
      currentSlide = index;
      isTransitioning = false;
      updateUI();
      var enterEvt = new CustomEvent('slide-enter', {
        detail: { index: index, direction: direction }
      });
      document.dispatchEvent(enterEvt);
    }

    // Update URL hash (#1 to #7)
    try {
      history.replaceState(null, '', '#' + (index + 1));
      localStorage.setItem('poclain-slide', index);
    } catch(err) {}
  }

  function nextSlide() { goToSlide(currentSlide + 1, 1); }
  function prevSlide() { goToSlide(currentSlide - 1, -1); }

  function updateUI() {
    // Progress bar
    var pbar = document.getElementById('progress-bar');
    if (pbar) {
      pbar.style.width = (((currentSlide + 1) / TOTAL_SLIDES) * 100) + '%';
    }

    // Slide dots
    var dots = document.querySelectorAll('.dot');
    dots.forEach(function(d, i) {
      d.classList.toggle('active', i === currentSlide);
    });

    // Update Speaker Notes panel
    updateNotes();
  }

  function updateNotes() {
    var content = document.getElementById('notes-content');
    if (!content) return;
    var slides = document.querySelectorAll('.slide');
    var notesEl = slides[currentSlide] ? slides[currentSlide].querySelector('.speaker-notes') : null;
    if (notesEl) {
      content.innerHTML = notesEl.innerHTML;
    } else {
      content.innerHTML = '<em>No speaker notes available for this slide.</em>';
    }
  }

  // Keyboard navigation & presenter shortcuts
  document.addEventListener('keydown', function(e) {
    if (overviewVisible && e.key === 'Escape') {
      toggleOverview();
      return;
    }
    if (blackoutVisible && (e.key === 'b' || e.key === 'B' || e.key === 'Escape')) {
      toggleBlackout();
      return;
    }

    switch(e.key) {
      case 'ArrowRight':
      case ' ':
      case 'PageDown':
      case 'ArrowDown':
        e.preventDefault();
        nextSlide();
        break;

      case 'ArrowLeft':
      case 'PageUp':
      case 'ArrowUp':
        e.preventDefault();
        prevSlide();
        break;

      case 'Home':
        e.preventDefault();
        goToSlide(0, -1);
        break;

      case 'End':
        e.preventDefault();
        goToSlide(TOTAL_SLIDES - 1, 1);
        break;

      case 'n':
      case 'N':
        toggleNotes();
        break;

      case 'o':
      case 'O':
        toggleOverview();
        break;

      case 'f':
      case 'F':
        toggleFullscreen();
        break;

      case 'b':
      case 'B':
        toggleBlackout();
        break;

      case 'p':
      case 'P':
        // 'P' key opens print-friendly mode
        window.print();
        break;
    }
  });

  // Touch & Swipe navigation
  var touchStartX = 0;
  var touchStartY = 0;
  document.addEventListener('touchstart', function(e) {
    if (e.touches.length === 1) {
      touchStartX = e.touches[0].screenX;
      touchStartY = e.touches[0].screenY;
    }
  }, { passive: true });

  document.addEventListener('touchend', function(e) {
    if (e.changedTouches.length === 1) {
      var dx = e.changedTouches[0].screenX - touchStartX;
      var dy = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
        if (dx < 0) nextSlide();
        else prevSlide();
      }
    }
  }, { passive: true });

  // Click navigation zones (left 15% / right 15%)
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('click-zone-left')) {
      prevSlide();
    } else if (e.target.classList.contains('click-zone-right')) {
      nextSlide();
    }
  });

  // Presenter feature toggles
  function toggleNotes() {
    notesVisible = !notesVisible;
    var panel = document.getElementById('notes-panel');
    if (panel) panel.classList.toggle('visible', notesVisible);
  }

  function toggleOverview() {
    overviewVisible = !overviewVisible;
    var ov = document.getElementById('overview');
    if (ov) ov.classList.toggle('visible', overviewVisible);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(function(){});
    } else {
      document.exitFullscreen().catch(function(){});
    }
  }

  function toggleBlackout() {
    blackoutVisible = !blackoutVisible;
    var bo = document.getElementById('blackout');
    if (bo) bo.classList.toggle('visible', blackoutVisible);
  }

  // ESRS Chip hover highlighting: highlights all matching data-esrs elements on active slide
  function setupChipHighlighting() {
    document.addEventListener('mouseenter', function(e) {
      if (!e.target || typeof e.target.closest !== 'function') return;
      var chip = e.target.closest('[data-esrs]');
      if (!chip) return;
      var esrs = chip.getAttribute('data-esrs');
      var slide = chip.closest('.slide');
      if (!slide) return;
      slide.classList.add('esrs-highlight-active');
      slide.querySelectorAll('[data-esrs="' + esrs + '"]').forEach(function(el) {
        el.classList.add('highlighted');
      });
    }, true);

    document.addEventListener('mouseleave', function(e) {
      if (!e.target || typeof e.target.closest !== 'function') return;
      var chip = e.target.closest('[data-esrs]');
      if (!chip) return;
      var slide = chip.closest('.slide');
      if (!slide) return;
      slide.classList.remove('esrs-highlight-active');
      slide.querySelectorAll('.highlighted').forEach(function(el) {
        el.classList.remove('highlighted');
      });
    }, true);
  }

  // Setup legend dropdown toggle
  function setupLegend() {
    var trigger = document.getElementById('legend-trigger');
    var dropdown = document.getElementById('legend-dropdown');
    if (trigger && dropdown) {
      trigger.addEventListener('click', function(e) {
        e.stopPropagation();
        dropdown.classList.toggle('visible');
      });
      document.addEventListener('click', function(e) {
        if (!e.target || typeof e.target.closest !== 'function') return;
        if (!e.target.closest('#mini-legend')) {
          dropdown.classList.remove('visible');
        }
      });
    }
  }

  // Setup overview grid items
  function setupOverviewGrid() {
    var grid = document.getElementById('overview-grid');
    if (!grid) return;
    grid.innerHTML = '';
    var titles = [
      'Title: Strategy to ESRS',
      'I — Poclain Hydraulics Profile',
      'II — NEW!GEN 2030 (+176 M€)',
      'III — Activities & CSR Initiatives',
      'IV — Dashboard KPI (GHG, Energy, Social)',
      'V — ESRS Alignment & Roadmap',
      'Closing — Decisions Requested'
    ];
    titles.forEach(function(t, i) {
      var thumb = document.createElement('div');
      thumb.className = 'overview-thumb';
      thumb.innerHTML = '<div class="overview-thumb-label"><strong>Slide ' + (i + 1) + '</strong><br>' + t + '</div>';
      thumb.addEventListener('click', function() {
        toggleOverview();
        goToSlide(i);
      });
      grid.appendChild(thumb);
    });
  }

  // Setup slide dots
  function setupDots() {
    var container = document.getElementById('slide-dots');
    if (!container) return;
    container.innerHTML = '';
    for (var i = 0; i < TOTAL_SLIDES; i++) {
      var dot = document.createElement('div');
      dot.className = 'dot';
      dot.setAttribute('data-slide', i);
      dot.setAttribute('title', 'Slide ' + (i + 1));
      dot.addEventListener('click', (function(idx) {
        return function() { goToSlide(idx); };
      })(i));
      container.appendChild(dot);
    }
  }

  // Initialize
  function init() {
    scaleViewport();
    window.addEventListener('resize', scaleViewport);

    // Parse URL hash (#1 to #7) or read from localStorage
    var hashVal = parseInt(location.hash.replace(/[^0-9]/g, ''), 10);
    var savedVal = null;
    try {
      savedVal = parseInt(localStorage.getItem('poclain-slide'), 10);
    } catch(err) {}

    var startSlide = 0;
    if (hashVal >= 1 && hashVal <= TOTAL_SLIDES) {
      startSlide = hashVal - 1;
    } else if (savedVal !== null && savedVal >= 0 && savedVal < TOTAL_SLIDES) {
      startSlide = savedVal;
    }

    var slides = document.querySelectorAll('.slide');
    slides.forEach(function(s, i) {
      s.classList.toggle('active', i === startSlide);
      s.style.opacity = i === startSlide ? '1' : '0';
    });
    currentSlide = startSlide;

    try {
      history.replaceState(null, '', '#' + (startSlide + 1));
    } catch(err) {}

    setupDots();
    setupOverviewGrid();
    setupChipHighlighting();
    setupLegend();
    updateUI();

    // Trigger initial slide-enter event after short delay
    setTimeout(function() {
      var enterEvt = new CustomEvent('slide-enter', {
        detail: { index: startSlide, direction: 1 }
      });
      document.dispatchEvent(enterEvt);
    }, 250);
  }

  // Public API
  window.PoclainNav = {
    goToSlide: goToSlide,
    nextSlide: nextSlide,
    prevSlide: prevSlide,
    getCurrentSlide: function() { return currentSlide; },
    toggleNotes: toggleNotes,
    toggleOverview: toggleOverview,
    toggleFullscreen: toggleFullscreen,
    toggleBlackout: toggleBlackout,
    isReducedMotion: function() { return reducedMotion; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
