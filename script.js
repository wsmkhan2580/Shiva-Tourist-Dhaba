/* ============================================================
   SHIVA TOURIST DHABA — script.js
   Features: Preloader, Navbar, Smooth Scroll, Menu Filter,
             Gallery Lightbox, Scroll Reveal, Contact Form,
             Back-to-Top, Floating Buttons
   ============================================================ */

/* ===================================================
   1. PRELOADER — Fixed version
   =================================================== */
function hidePreloader() {
  var preloader = document.getElementById('preloader');
  if (!preloader) return;
  preloader.classList.add('hide');
  setTimeout(function () {
    preloader.style.display = 'none';
  }, 800);
  // Trigger hero reveal
  document.querySelectorAll('#home .reveal').forEach(function (el) {
    el.classList.add('visible');
  });
}

// Try on DOMContentLoaded first (faster)
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(hidePreloader, 1500);
});

// Fallback: force hide after 3 seconds no matter what
setTimeout(hidePreloader, 3000);

/* ===================================================
   2. NAVBAR — Sticky shadow + Hamburger + Mobile Menu
   =================================================== */
(function () {
  var navbar      = document.getElementById('navbar');
  var hamburger   = document.getElementById('hamburger');
  var mobileMenu  = document.getElementById('mobileMenu');
  var mobLinks    = document.querySelectorAll('.mob-link');

  // Scroll shadow
  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Toggle hamburger
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu on link click + smooth scroll
  mobLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = link.getAttribute('href');
      if (target && target.startsWith('#')) {
        e.preventDefault();
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        scrollToSection(target);
      }
    });
  });

  // Desktop nav smooth scroll
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = link.getAttribute('href');
      if (target && target.startsWith('#')) {
        e.preventDefault();
        scrollToSection(target);
      }
    });
  });

  // Hero buttons scroll
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = anchor.getAttribute('href');
      if (href && href.length > 1 && !anchor.hasAttribute('data-no-scroll')) {
        var el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          scrollToSection(href);
        }
      }
    });
  });
})();

function scrollToSection(selector) {
  var target = document.querySelector(selector);
  if (!target) return;
  var offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 66;
  window.scrollTo({ top: offsetTop, behavior: 'smooth' });
}

/* ===================================================
   3. SCROLL REVEAL (Intersection Observer)
   =================================================== */
(function () {
  var revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(function (el, i) {
    // Stagger delay for grid children
    el.style.transitionDelay = (i % 4) * 0.08 + 's';
    observer.observe(el);
  });
})();

/* ===================================================
   4. MENU FILTER (Category Tabs)
   =================================================== */
(function () {
  var tabBtns   = document.querySelectorAll('.tab-btn');
  var menuCards = document.querySelectorAll('.menu-card');
  if (!tabBtns.length) return;

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Active state
      tabBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var cat = btn.getAttribute('data-cat');

      menuCards.forEach(function (card) {
        var cardCat = card.getAttribute('data-cat');
        if (cat === 'all' || cardCat === cat) {
          card.style.display = '';
          // Re-trigger reveal
          card.classList.remove('visible');
          setTimeout(function () { card.classList.add('visible'); }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
})();

/* ===================================================
   5. GALLERY LIGHTBOX
   =================================================== */
(function () {
  var galleryItems = document.querySelectorAll('.gallery-item');
  var lightbox     = document.getElementById('lightbox');
  var lbImg        = document.getElementById('lbImg');
  var lbClose      = document.getElementById('lbClose');
  var lbPrev       = document.getElementById('lbPrev');
  var lbNext       = document.getElementById('lbNext');

  if (!lightbox || !galleryItems.length) return;

  var images = [];
  var current = 0;

  // Build images array
  galleryItems.forEach(function (item, i) {
    var src = item.getAttribute('data-src') || item.querySelector('img').src;
    images.push(src);

    item.addEventListener('click', function () {
      current = i;
      openLightbox(current);
    });
  });

  function openLightbox(idx) {
    lbImg.src = images[idx];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  function showNext() {
    current = (current + 1) % images.length;
    lbImg.style.opacity = '0';
    setTimeout(function () {
      lbImg.src = images[current];
      lbImg.style.opacity = '1';
    }, 180);
  }

  function showPrev() {
    current = (current - 1 + images.length) % images.length;
    lbImg.style.opacity = '0';
    setTimeout(function () {
      lbImg.src = images[current];
      lbImg.style.opacity = '1';
    }, 180);
  }

  lbImg.style.transition = 'opacity 0.18s ease';
  lbClose.addEventListener('click', closeLightbox);
  lbNext.addEventListener('click', showNext);
  lbPrev.addEventListener('click', showPrev);

  // Click outside image to close
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowRight')  showNext();
    if (e.key === 'ArrowLeft')   showPrev();
  });

  // Touch swipe support
  var touchStartX = 0;
  lightbox.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener('touchend', function (e) {
    var diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? showNext() : showPrev();
    }
  });
})();

/* ===================================================
   6. CONTACT FORM (Frontend Only)
   =================================================== */
(function () {
  var form        = document.getElementById('contactForm');
  var successMsg  = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name    = document.getElementById('formName').value.trim();
    var phone   = document.getElementById('formPhone').value.trim();
    var message = document.getElementById('formMessage').value.trim();

    if (!name || !phone || !message) {
      alert('Please fill in all required fields (Name, Phone, Message).');
      return;
    }

    // Simulate send — in production connect to backend or EmailJS
    var submitBtn = form.querySelector('.btn-submit');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    setTimeout(function () {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      if (successMsg) {
        successMsg.style.display = 'block';
        setTimeout(function () { successMsg.style.display = 'none'; }, 5000);
      }
    }, 1400);
  });
})();

/* ===================================================
   7. BACK TO TOP BUTTON
   =================================================== */
(function () {
  var backTop = document.getElementById('backTop');
  if (!backTop) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      backTop.classList.add('show');
    } else {
      backTop.classList.remove('show');
    }
  });

  backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ===================================================
   8. ACTIVE NAV LINK HIGHLIGHT (scroll spy)
   =================================================== */
(function () {
  var sections  = document.querySelectorAll('section[id]');
  var navAnchors = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navAnchors.length) return;

  window.addEventListener('scroll', function () {
    var scrollY = window.pageYOffset + 80;

    sections.forEach(function (section) {
      var top    = section.offsetTop;
      var height = section.offsetHeight;
      var id     = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navAnchors.forEach(function (a) {
          a.style.color = '';
          a.style.borderBottomColor = '';
        });
        var active = document.querySelector('.nav-links a[href="#' + id + '"]');
        if (active) {
          active.style.color = 'var(--orange)';
          active.style.borderBottomColor = 'var(--orange)';
        }
      }
    });
  });
})();
