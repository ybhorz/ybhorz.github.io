// Slide deck: dots, arrows, arrow keys, swipe (native scroll) and #slide-id links.
{
const deck = document.querySelector('.deck');
if (deck) {
  const track = deck.querySelector('.track');
  const slides = [...track.querySelectorAll('.slide')];
  const dots = deck.querySelector('.dots');
  const prev = deck.querySelector('.prev');
  const next = deck.querySelector('.next');
  dots.innerHTML = slides.map((s, i) => `<button type="button" data-i="${i}">${i + 1}. ${s.dataset.label}</button>`).join('');
  const buttons = [...dots.querySelectorAll('button')];
  let cur = 0, fitH;
  const go = i => { i = Math.max(0, Math.min(slides.length - 1, i)); track.scrollTo({left: slides[i].offsetLeft - track.offsetLeft, behavior: 'smooth'}); };
  const mark = i => {
    cur = i;
    buttons.forEach((b, j) => b.setAttribute('aria-current', j === i ? 'true' : 'false'));
    prev.disabled = i === 0; next.disabled = i === slides.length - 1;
    if (location.hash.slice(1) !== slides[i].id) history.replaceState(null, '', '#' + slides[i].id);
    if (typeof fitH === 'function') fitH();
  };
  buttons.forEach(b => b.addEventListener('click', () => go(+b.dataset.i)));
  prev.addEventListener('click', () => go(cur - 1));
  next.addEventListener('click', () => go(cur + 1));
  document.addEventListener('keydown', e => {
    if (e.target.closest('input,textarea,select')) return;
    if (e.key === 'ArrowRight') { go(cur + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { go(cur - 1); e.preventDefault(); }
  });
  // the track takes the height of the current slide, so each slide is as tall as its own content
  fitH = () => { track.style.height = slides[cur].offsetHeight + 'px'; };
  const fromScroll = () => { const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); if (i !== cur) mark(Math.max(0, Math.min(slides.length - 1, i))); };
  let raf = 0; track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fromScroll); });
  const ro = new ResizeObserver(() => fitH()); slides.forEach(s => ro.observe(s));
  const fromHash = () => { const i = slides.findIndex(s => s.id === location.hash.slice(1)); if (i >= 0) track.scrollTo({left: slides[i].offsetLeft - track.offsetLeft, behavior: 'instant'}); };
  window.addEventListener('hashchange', fromHash);
  fromHash(); window.scrollTo(0, 0);
  window.addEventListener('load', () => { fromHash(); window.scrollTo(0, 0); }); mark(Math.max(0, slides.findIndex(s => s.id === location.hash.slice(1))));
}
}
