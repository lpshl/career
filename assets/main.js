{
  const btn = document.querySelector('.menu');
  const nav = document.querySelector('.nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? '닫기' : '메뉴';
    });
  }

  const show = el => {
    el.classList.add('in');
    el.querySelectorAll('.bar .t i').forEach(i => { i.style.width = i.dataset.w + '%'; });
  };
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(show);
  }
}
