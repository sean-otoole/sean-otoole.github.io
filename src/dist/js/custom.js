// Navigation, theme, "show more" lists and scroll effects. Edit directly: no build step.
(function () {
  var root = document.documentElement;
  function all(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  // Mobile menu
  var burger = document.querySelector('.navbar-burger');
  var menu = document.getElementById('main-menu');
  function setMenu(open) {
    burger.classList.toggle('is-active', open);
    menu.classList.toggle('is-active', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', function () {
    setMenu(!menu.classList.contains('is-active'));
  });
  all('a', menu).forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });

  // Dark mode (the saved choice is applied by the inline script in <head>)
  var toggle = document.querySelector('.theme-toggle');
  function labelToggle() {
    var dark = root.dataset.theme === 'dark';
    toggle.textContent = dark ? 'Light mode' : 'Dark mode';
  }
  toggle.addEventListener('click', function () {
    var theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch (e) { /* storage unavailable */ }
    labelToggle();
  });
  labelToggle();

  // Collapse long lists
  function collapse(list, extra, moreText) {
    if (!extra.length) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'show-more';
    function render(open) {
      extra.forEach(function (item) { item.hidden = !open; });
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'Show less' : moreText;
    }
    button.addEventListener('click', function () {
      render(button.getAttribute('aria-expanded') !== 'true');
    });
    render(false);
    list.insertAdjacentElement('afterend', button);
  }
  all('#experience .content > ul, #education .content > ul').forEach(function (list) {
    var extra = all('li', list).slice(3);
    collapse(list, extra, 'Show ' + extra.length + ' more');
  });
  all('#talks .content > ul').forEach(function (list) {
    var posters = all('li', list).filter(function (item) { return !item.querySelector('.accent-text'); });
    collapse(list, posters, 'Show ' + posters.length + ' poster presentations');
  });

  // Open projects from the keyboard
  all('.modal-trigger').forEach(function (trigger) {
    trigger.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        trigger.click();
      }
    });
  });

  if (!('IntersectionObserver' in window)) return;

  // Fade sections in
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      }
    });
  });
  all('section.section > .container').forEach(function (el) {
    el.classList.add('reveal');
    reveal.observe(el);
  });

  // Highlight the current section in the menu
  var current = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var link = menu.querySelector('a[href="#' + entry.target.id + '"]');
      if (link) link.classList.toggle('is-current', entry.isIntersecting);
    });
  }, { rootMargin: '-30% 0px -69% 0px' });
  all('section.section[id]').forEach(function (el) { current.observe(el); });
})();
