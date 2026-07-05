document.addEventListener('DOMContentLoaded', () => {
  // Intro Sequence
  const intro = document.getElementById('intro');
  const iw1 = document.querySelector('.iw1');
  const iw2 = document.querySelector('.iw2');
  const foot = document.querySelector('.intro-foot');
  
  if (intro) {
    setTimeout(() => {
      if(iw1) iw1.classList.add('visible');
    }, 200);
    setTimeout(() => {
      if(iw2) iw2.classList.add('visible');
    }, 400);
    setTimeout(() => {
      if(foot) foot.classList.add('visible');
    }, 800);
    // Prevent browser from restoring scroll position
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';

    let introDismissed = false;
    const dismissIntro = () => {
      if (introDismissed) return;
      introDismissed = true;
      
      intro.classList.add('hide');
      document.body.style.overflow = '';
      window.scrollTo(0, 0); // Ensure they start at the top
      
      // Trigger Hero Animation
      setTimeout(() => {
        document.querySelectorAll('.hw').forEach(el => el.classList.add('visible'));
      }, 500);
    };

    // Wait for user to scroll or click before dismissing
    window.addEventListener('wheel', dismissIntro, { once: true });
    window.addEventListener('touchmove', dismissIntro, { once: true });
    window.addEventListener('scroll', dismissIntro, { once: true });
    window.addEventListener('click', dismissIntro, { once: true });
  }

  // Scroll Reveal Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  
  document.querySelectorAll('.sr').forEach(el => observer.observe(el));

  // Back to top
  const backBtn = document.getElementById('backToTop');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Menu Hover Interaction
  if (window.innerWidth > 767) {
    const menuItems = document.querySelectorAll('.menu-list-item');
    const hoverImg = document.getElementById('menuHoverImg');
    const hoverContainer = document.querySelector('.menu-hover-container');

    if (menuItems.length && hoverImg && hoverContainer) {
      menuItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
          const src = item.getAttribute('data-img');
          if (src) {
            hoverImg.src = src;
            hoverContainer.classList.add('active');
          }
        });
        item.addEventListener('mouseleave', () => {
          hoverContainer.classList.remove('active');
        });
      });
    }
  }
});
