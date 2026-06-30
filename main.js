// 梅岭黄77养的鸡 - 官网交互脚本

// Header 滚动效果
(function() {
  const header = document.getElementById('header');
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// 移动端菜单
(function() {
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', function() {
    menuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });

  // 点击菜单项关闭
  const links = mobileMenu.querySelectorAll('.mobile-link');
  links.forEach(function(link) {
    link.addEventListener('click', function() {
      menuBtn.classList.remove('active');
      mobileMenu.classList.remove('open');
    });
  });
})();

// 滚动入场动画 - IntersectionObserver
(function() {
  const elements = document.querySelectorAll(
    '.section-header, .problem-card, .identify-card, .product-card, .review-card, ' +
    '.standard-card, .faq-item, .qr-card, .promise-item, .story-image, .env-img'
  );

  if (!('IntersectionObserver' in window)) {
    elements.forEach(function(el) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; });
    return;
  }

  elements.forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  });

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function() {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 60);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  elements.forEach(function(el) { observer.observe(el); });
})();

// 平滑锚点跳转（带header偏移）
(function() {
  const headerHeight = 64;
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(function(link) {
    link.addEventListener('click', function(e) {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight + 1;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();

// 图片懒加载兜底
(function() {
  if ('loading' in HTMLImageElement.prototype) return;
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(function(img) {
    if (img.complete) return;
    img.src = img.src;
  });
})();
