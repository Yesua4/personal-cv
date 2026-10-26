// Loader
window.addEventListener('load', () => setTimeout(() => document.getElementById('loader').classList.add('done'), 400));
document.getElementById('year').textContent = new Date().getFullYear();

// Typing effect for the hero code card
const code = document.getElementById('code');
const text = code.dataset.text;
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { code.textContent = text; }
else { let i = 0; (function type() { code.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(type, 22); })(); }

// Mobile menu
const menuBtn = document.getElementById('menuBtn'), links = document.getElementById('links');
menuBtn.addEventListener('click', () => menuBtn.setAttribute('aria-expanded', links.classList.toggle('open')));
links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); } });

// Reveal timeline items and animate skill bars when scrolled into view
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add('in');
  en.target.querySelectorAll?.('i[data-level]').forEach(b => b.style.width = b.dataset.level + '%');
  io.unobserve(en.target);
}), { threshold: .3 });
document.querySelectorAll('.reveal, .bars').forEach(el => io.observe(el));

// Highlight current section in nav
const sections = [...document.querySelectorAll('main section[id]')];
const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) links.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => spy.observe(s));

// Project filters
document.getElementById('filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#filters button').forEach(x => x.classList.toggle('active', x === b));
  document.querySelectorAll('.card').forEach(c => c.classList.toggle('hide', b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f));
});
