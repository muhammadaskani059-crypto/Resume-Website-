// Add your details here. Anything left empty is not shown on the page.
const CONTACT = {
  email: 'muhammadaskani059@gmail.com',
  phone: '+92 300 2926606',
  github: '',    // GitHub username only
  linkedin: 'maskani18'   // the part after linkedin.com/in/
};

const root = document.documentElement;
root.classList.add('js');

document.getElementById('year').textContent = new Date().getFullYear();

/* Contact links */
const contactList = document.getElementById('contactList');

function addContact(label, text, href) {
  const item = document.createElement('li');
  const name = document.createElement('span');
  const link = document.createElement('a');
  name.textContent = label;
  link.textContent = text;
  link.href = href;
  if (href.startsWith('https:')) {
    link.target = '_blank';
    link.rel = 'noopener';
  }
  item.append(name, link);
  contactList.append(item);
}

if (CONTACT.email) addContact('Email', CONTACT.email, 'mailto:' + CONTACT.email);
if (CONTACT.phone) addContact('Phone', CONTACT.phone, 'tel:' + CONTACT.phone.replace(/\s/g, ''));
if (CONTACT.github) addContact('GitHub', 'github.com/' + CONTACT.github, 'https://github.com/' + CONTACT.github);
if (CONTACT.linkedin) addContact('LinkedIn', 'linkedin.com/in/' + CONTACT.linkedin, 'https://www.linkedin.com/in/' + CONTACT.linkedin);

/* Light and dark theme */
document.getElementById('themeButton').addEventListener('click', function () {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
});

/* Save as PDF uses the print styles in style.css */
document.getElementById('printButton').addEventListener('click', function () {
  window.print();
});

/* Highlight the skills I am focusing on */
const skillButton = document.getElementById('skillButton');
const skillMessage = document.getElementById('skillMessage');

skillButton.addEventListener('click', function () {
  const on = document.getElementById('skillList').classList.toggle('show-focus');
  skillButton.setAttribute('aria-pressed', on);
  skillMessage.textContent = on
    ? 'Current learning focus: PHP, Laravel, JavaScript and building responsive web applications.'
    : '';
});

/* Close the mobile menu after choosing a section */
const toggler = document.querySelector('.navbar-toggler');
const navLinks = document.querySelectorAll('#navMenu .nav-link');

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    if (toggler.getAttribute('aria-expanded') === 'true') toggler.click();
  });
});

/* Scroll progress and current section in the menu */
const progress = document.getElementById('scrollProgress');
const sections = document.querySelectorAll('main section[id]');

function onScroll() {
  const max = root.scrollHeight - window.innerHeight;
  progress.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';

  let current = '';
  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = section.id;
  });
  if (max > 0 && window.scrollY >= max - 2) current = 'contact';

  navLinks.forEach(function (link) {
    const active = link.getAttribute('href') === '#' + current;
    link.classList.toggle('current', active);
    if (active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

/* Fade sections in as they are reached */
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(function (item) { observer.observe(item); });
} else {
  revealItems.forEach(function (item) { item.classList.add('visible'); });
}
