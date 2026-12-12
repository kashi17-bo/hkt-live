(() => {
  const links = [...document.querySelectorAll('.nav-link')];
  const sections = ['overview', 'members', 'contract'].map(id => document.getElementById(id));
  const setActive = () => {
    let current = sections[0].id;
    for (const section of sections) {
      if (section && section.getBoundingClientRect().top < window.innerHeight * 0.45) current = section.id;
    }
    links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
  };
  window.addEventListener('scroll', setActive, { passive: true });
  window.addEventListener('resize', setActive);
  setActive();

  // アコーディオンは複数同時に開ける仕様。見出しタップで条文ヒントを表示。
  document.querySelectorAll('details').forEach(item => {
    item.addEventListener('toggle', () => {
      item.setAttribute('aria-expanded', String(item.open));
    });
  });
})();