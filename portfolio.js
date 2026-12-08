const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

document.documentElement.classList.add('has-js');

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('pointerdown', event => {
  if (nav.classList.contains('open') && !nav.contains(event.target) && !menu.contains(event.target)) {
    setMenu(false);
  }
});
document.querySelector('.site-header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
window.matchMedia('(max-width: 740px)').addEventListener('change', () => setMenu(false));

const clock = document.querySelector('#local-time');
const clockFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false
});

let nextClockUpdate;

function updateClock() {
  clearTimeout(nextClockUpdate);
  if (document.hidden) return;
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = clockFormat.format(now) + ' IST';
  nextClockUpdate = window.setTimeout(updateClock, 60000 - now.getTime() % 60000);
}

updateClock();
document.addEventListener('visibilitychange', updateClock);

// Only production traffic belongs in the portfolio's visitor total.
const portfolioHosts = ['tarunbansal.me', 'www.tarunbansal.me', 'tarunbansal19.github.io'];
async function showVisitorCount() {
  const field = document.getElementById('visitor-count');
  try {
    const response = await fetch('https://cdn.busuanzi.cc/api.php', {
      method: 'POST',
      credentials: 'omit',
      referrerPolicy: 'origin',
      body: JSON.stringify({ url: 'https://tarunbansal.me/', referrer: '' })
    });
    if (!response.ok) throw new Error('Counter unavailable');
    const stats = await response.json();
    const total = String(stats.busuanzi_site_uv);
    if (!/^\d+$/.test(total)) throw new Error('Missing visitor total');
    field.textContent = Number(total).toLocaleString('en-IN');
  } catch {
    field.textContent = 'Unavailable';
  }
}

if (portfolioHosts.includes(location.hostname)) {
  showVisitorCount();
}
