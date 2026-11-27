document.getElementById('y').textContent = new Date().getFullYear();
const nav = document.getElementById('nav'), btn = document.querySelector('.menu-btn');
btn.addEventListener('click', () => btn.setAttribute('aria-expanded', nav.classList.toggle('open')));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });

// marquee: gandakan isi agar putarannya mulus
const mq = document.querySelector('.marquee__in');
mq.innerHTML += mq.innerHTML;

// tab tangkapan layar ERP
const shots = document.querySelectorAll('#erpshot img');
document.querySelectorAll('.tabs button').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', b === t));
  shots.forEach((im, i) => im.hidden = i !== +t.dataset.i);
}));

// pembesar gambar
const dlg = document.getElementById('lightbox'), big = dlg.querySelector('img');
document.querySelectorAll('.shot').forEach(b => b.addEventListener('click', () => {
  const img = b.querySelector('img:not([hidden])'); big.src = img.src; big.alt = img.alt; dlg.showModal();
}));
dlg.addEventListener('click', () => dlg.close());

// menu aktif saat scroll
const links = [...nav.querySelectorAll('a')];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(s => io.observe(s));

// tiket diagnosa
const run = document.getElementById('run'), steps = [...document.querySelectorAll('#ticket .steps li')];
const state = document.getElementById('state'), result = document.getElementById('result');
const gap = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700;
run.addEventListener('click', () => {
  steps.forEach(s => s.classList.remove('done')); result.hidden = true;
  state.textContent = 'Diproses'; state.classList.remove('ok'); run.disabled = true;
  steps.forEach((s, i) => setTimeout(() => {
    s.classList.add('done');
    if (i === steps.length - 1) { state.textContent = 'Selesai'; state.classList.add('ok'); result.hidden = false; run.disabled = false; run.textContent = 'Ulangi diagnosa'; }
  }, gap * (i + 1)));
});
