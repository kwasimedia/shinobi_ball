const $ = selector => document.querySelector(selector);
const fighters = ['Genzo','Tatsugoro','Kotaro','Hayato','Hayatoshi','Kaito','Iori','Kosuke','Fubuki','Homura'];
const stages = ['Fishing Village','Shukuba Post-Town','Tanada Rice Terraces','Rakuichi Night Market','Sakai Merchant Canal','Yamajiro Castle Ruins'];
let selected = 6, stage = 0;

function showClan(index) {
  selected = (index + clans.length) % clans.length;
  const c = clans[selected];
  const name = fighters[selected];
  $('#hero').src = $('#player').src = `art/${c.id}.webp`;
  $('#hero').alt = `${name} holding the Shinobi Ball`;
  $('#badge').src = $('#seal').src = `art/${c.id}.png`;
  $('#fighter-name').textContent = name;
  $('#fighter-clan').textContent = `${c.name} clan`;
  $('#style').textContent = c.style;
  $('#clan').textContent = c.name;
  $('#blurb').textContent = c.blurb;
  $('#skills').replaceChildren();
  for (const [skill, effect] of c.skills) {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = skill;
    dd.textContent = effect;
    $('#skills').append(dt, dd);
  }
  [...$('#choices').children].forEach((button,i) => button.setAttribute('aria-pressed',i === selected));
}
clans.forEach((c,i) => {
  const button = document.createElement('button');
  button.innerHTML = `<img src="art/${c.id}.png" alt="">${c.name}`;
  button.onclick = () => showClan(i);
  $('#choices').append(button);
});
showClan(selected);
$('.fighter .prev').onclick = () => showClan(selected - 1);
$('.fighter .next').onclick = () => showClan(selected + 1);

const viewer = $('#viewer');
function showStage(index) {
  stage = (index + stages.length) % stages.length;
  $('#shot').src = `art/stage${stage}.webp`;
  $('#shot').alt = `${stages[stage]} gameplay`;
  $('#arena').textContent = stages[stage];
  $('#count').textContent = `${stage + 1} / ${stages.length}`;
  if (!viewer.open) viewer.showModal();
}
stages.forEach((name,i) => {
  const button = document.createElement('button');
  button.innerHTML = `<img loading="lazy" alt="" src="art/stage${i}.webp"><span>${name}</span>`;
  button.onclick = () => showStage(i);
  $('#stages').append(button);
});
$('#gallery').onclick = () => showStage(0);
$('#viewer .prev').onclick = () => showStage(stage - 1);
$('#viewer .next').onclick = () => showStage(stage + 1);
viewer.onkeydown = e => {
  if (e.key === 'ArrowLeft') showStage(stage - 1);
  if (e.key === 'ArrowRight') showStage(stage + 1);
};
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  };
});
document.querySelectorAll('[href="#download"]').forEach(link => {
  link.onclick = e => {
    e.preventDefault();
    $('#download').showModal();
  };
});
if (location.hash === '#download') $('#download').showModal();

function menu(open) {
  $('#nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick = () => menu(!$('#nav').classList.contains('open'));
document.addEventListener('click', e => { if (!e.target.closest('#menu')) menu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#nav').classList.contains('open')) {
    menu(false);
    $('#menu').focus();
  }
});
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    $('#nav [aria-current]')?.removeAttribute('aria-current');
    $(`#nav [href="#${entry.target.id}"]`).setAttribute('aria-current','location');
  }
},{rootMargin:'-25% 0px -50% 0px'});
document.querySelectorAll('main section').forEach(s => observer.observe(s));

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let i = 0; i < 21; i++) {
    const petal = document.createElement('i');
    const size = 5 + Math.random()*12;
    petal.style.cssText = `left:${Math.random()*100}%;width:${size}px;height:${size*.55}px;opacity:${size/20};animation-duration:${10+Math.random()*11}s;animation-delay:-${Math.random()*20}s`;
    $('#petals').append(petal);
  }
  new IntersectionObserver(([entry]) => {
    $('#petals').hidden = !entry.isIntersecting;
  }).observe($('#game'));
}
