const menu = document.querySelector('#nav');
const toggle = document.querySelector('.toggle');
const links = [...menu.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const header = document.querySelector('header');

function setOpen(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
function closeMenu() { setOpen(false); }

toggle.hidden = false;
document.documentElement.classList.add('enhanced');
toggle.addEventListener('click', () => {
  const opening = !menu.classList.contains('open');
  setOpen(opening);
  if (opening) links[0].focus({preventScroll: true});
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    closeMenu();
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) closeMenu();
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) closeMenu();
});
matchMedia('(max-width: 760px)').addEventListener('change', closeMenu);

// The final section can be shorter than the viewport.
function syncNavigation() {
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const threshold = header.offsetHeight + innerHeight * 0.22;
  let current = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= threshold) current = index;
  });
  if (bottom) current = sections.length - 1;
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
syncNavigation();
window.addEventListener('scroll', syncNavigation, {passive:true});
window.addEventListener('resize', syncNavigation);

const copy = document.querySelector('.copy');
const message = document.querySelector('.email small');
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  let expiry;
  copy.addEventListener('click', async () => {
    const email = document.querySelector('.email a');
    try {
      await navigator.clipboard.writeText(email.textContent);
      message.textContent = 'Email copied';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(email);
      message.textContent = 'Email selected · copy manually';
    }
    clearTimeout(expiry);
    expiry = setTimeout(() => { message.textContent = ''; }, 3000);
  });
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrive');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('article, .roles > div').forEach(item => {
    if (item.getBoundingClientRect().top >= innerHeight) observer.observe(item);
  });
}
