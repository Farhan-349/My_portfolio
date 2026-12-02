/* =========================================================
   EDIT YOUR CONTENT HERE. Everything below the CONFIG block
   is behaviour and rarely needs changing.
   ========================================================= */
const CONFIG = {
  about: [
    ['Name', 'Aqib Javed'], ['Degree', 'BS Computer Science'], ['University', 'University of Sargodha'],
    ['Semester', '3rd Semester'], ['Location', 'Pakistan'],
    ['Interests', 'Programming, Web Development, Technology, Problem Solving']
  ],
  // level = proficiency percentage (kept at student level; edit freely)
  skills: [
    { title: 'Programming Languages', icon: '</>', items: [['C++', 55], ['Python', 50], ['Java', 40]] },
    { title: 'Web Development', icon: '{ }', items: [['HTML5', 70], ['CSS3', 60], ['JavaScript', 45]] },
    { title: 'Database', icon: 'DB', items: [['MySQL', 45], ['SQL', 50]] },
    { title: 'Tools and Platforms', icon: '⚙', items: [['Visual Studio Code', 70], ['Git', 40], ['GitHub', 40]] }
  ],
  // status: honest label shown on each card (e.g. 'Sample entry', 'Completed').
  projects: [
    { name: 'Event Management System', status: 'Sample entry', tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'], colors: ['#8B5CF6', '#22D3EE'],
      desc: 'A web-based event management platform designed to organize events, manage bookings, maintain customer information, and simplify event planning.' },
    { name: 'Student Management System', status: 'Sample entry', tech: ['HTML', 'CSS', 'PHP', 'MySQL'], colors: ['#6366f1', '#8B5CF6'],
      desc: 'A student record management application that helps organize student profiles, attendance records, and academic information.' },
    { name: 'E-Commerce Website', status: 'Sample entry', tech: ['HTML', 'CSS', 'JavaScript'], colors: ['#22D3EE', '#6366f1'],
      desc: 'A modern shopping website featuring product listings, product details, shopping cart functionality, and an intuitive user interface.' },
    { name: 'Personal Expense Tracker', status: 'Concept', tech: ['Python', 'MySQL'], colors: ['#8B5CF6', '#ec4899'],
      desc: 'A simple application concept for recording daily expenses, tracking spending habits, and managing personal budgets.' },
    { name: 'Weather Forecast Application', status: 'Concept', tech: ['HTML', 'CSS', 'JavaScript', 'Weather API'], colors: ['#06b6d4', '#8B5CF6'],
      desc: 'A weather application concept that displays current weather information and forecasts through a weather API.' }
  ],
  learning: [
    ['Programming Fundamentals', 'Variables, control flow, functions, and basic problem solving.'],
    ['Object-Oriented Programming', 'Classes, objects, inheritance, and polymorphism.'],
    ['Data Structures and Algorithms', 'Arrays, linked lists, stacks, queues, and basic algorithms.'],
    ['Web Development Fundamentals', 'Building responsive pages with HTML, CSS, and JavaScript.'],
    ['Database Management Systems', 'Relational design and writing SQL queries with MySQL.'],
    ['Academic Projects', 'Applying coursework to small, practical projects.']
  ],
  placeholders: 1, // number of "future achievement" placeholder cards
  // ===== YOUR REAL CONTACT DETAILS GO HERE =====
  contact: {
    email: 'aqibjavedharal125@gmail.com',          // <- put your real Gmail here
    linkedin: 'https://linkedin.com/in/your-profile', // <- your LinkedIn profile URL
    phone: '+92 345 5636125'                                 // <- optional, e.g. '+923001234567'; leave '' to hide
  }
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Render content from CONFIG ---------- */
$('#about-cards').innerHTML = CONFIG.about.map(([k, v]) =>
  `<div class="glass info-card reveal"><p class="k">${esc(k)}</p><h3>${esc(v)}</h3></div>`).join('');

$('#skill-cards').innerHTML = CONFIG.skills.map(c => `
  <div class="glass reveal"><div class="ico" aria-hidden="true">${esc(c.icon)}</div><h3>${esc(c.title)}</h3>
  ${c.items.map(([n, l]) => `<div class="bar"><div><span>${esc(n)}</span><span>${l}%</span></div>
  <div class="track" role="progressbar" aria-label="${esc(n)}" aria-valuenow="${l}" aria-valuemin="0" aria-valuemax="100"><div class="fill" data-level="${l}"></div></div></div>`).join('')}</div>`).join('');

$('#project-cards').innerHTML = CONFIG.projects.map((p, i) => `
  <article class="glass proj reveal">
    <div class="thumb" style="background:linear-gradient(135deg,${p.colors[0]},${p.colors[1]})" role="img" aria-label="Illustration for ${esc(p.name)}">${esc(p.name.split(' ').map(w => w[0]).slice(0, 2).join(''))}</div>
    <div class="pbody"><h3>${esc(p.name)}</h3><span class="badge" style="align-self:flex-start;margin:0">${esc(p.status)}</span>
    <p>${esc(p.desc)}</p><div class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join('')}</div>
    <div class="prow"><button class="btn sm primary" data-i="${i}">View Details</button></div></div>
  </article>`).join('');

$('#learn-cards').innerHTML = CONFIG.learning.map(([t, d]) =>
  `<div class="glass learn reveal"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('') +
  Array(CONFIG.placeholders).fill('<div class="glass learn ph reveal"><h3>Future milestone</h3><p>Certificates, competitions, and achievements will be added here.</p></div>').join('');

/* ---------- Mobile menu + smooth-scroll close ---------- */
const burger = $('#burger'), links = $('#links');
const setMenu = open => { links.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
$$('a[href^="#"]', links).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

/* ---------- Active nav link (scroll spy) ---------- */
const navLinks = $$('.links a');
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

/* ---------- Scroll reveal + skill bars ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  $$('.fill', e.target).forEach(f => f.style.width = f.dataset.level + '%');
  io.unobserve(e.target);
}), { threshold: .15 });
$$('.reveal').forEach(el => io.observe(el));

/* ---------- Hero typing effect ---------- */
const typed = $('#typed'), full = typed.textContent;
if (!reduce) {
  typed.textContent = ''; let i = 0;
  (function type() { typed.textContent = full.slice(0, ++i); if (i < full.length) setTimeout(type, 55); })();
}

/* ---------- Hero particles (canvas) ---------- */
const cv = $('#particles'), ctx = cv.getContext('2d');
let pts = [];
function sizeCanvas() {
  cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
  pts = Array.from({ length: Math.min(50, cv.width / 24) }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.8 + .4, v: Math.random() * .3 + .1, c: Math.random() > .5 ? '139,92,246' : '34,211,238' }));
}
function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  pts.forEach(p => { p.y -= p.v; if (p.y < 0) p.y = cv.height; ctx.fillStyle = `rgba(${p.c},.6)`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); });
  if (!reduce) requestAnimationFrame(draw);
}
sizeCanvas(); draw(); addEventListener('resize', () => { sizeCanvas(); if (reduce) draw(); });

/* ---------- Project details modal ---------- */
const modal = $('#modal');
$('#project-cards').addEventListener('click', e => {
  const b = e.target.closest('[data-i]'); if (!b) return;
  const p = CONFIG.projects[b.dataset.i];
  $('#modal-body').innerHTML = `<h3>${esc(p.name)}</h3><span class="badge">${esc(p.status)}</span><p class="muted">${esc(p.desc)}</p>
    <p style="margin:1rem 0 .5rem"><strong>Technologies</strong></p><div class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join('')}</div>
    <p class="note">This is a sample academic entry. Edit its status and details in script.js once the project is complete.</p>`;
  modal.showModal();
});
$('#close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

/* ---------- Contact links: email opens Gmail compose on desktop, mail app on phones ---------- */
const { email, linkedin, phone } = CONFIG.contact;
const desktop = matchMedia('(hover:hover) and (pointer:fine)').matches;
const mailHref = desktop
  ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent('Hello Aqib')}`
  : `mailto:${email}?subject=${encodeURIComponent('Hello Aqib')}`;
$$('.mail-link').forEach(a => {
  a.href = mailHref;
  if (desktop) { a.target = '_blank'; a.rel = 'noopener'; }
  const t = $('.mail-text', a); if (t) t.textContent = email;
});
$$('.li-link').forEach(a => { a.href = linkedin; a.target = '_blank'; a.rel = 'noopener'; });
if (phone) {
  const card = $('.tel-link'); card.hidden = false; card.href = 'tel:' + phone.replace(/\s/g, '');
  $('.tel-text', card).textContent = phone;
}

/* ---------- Back to top, year, nav shadow ---------- */
const topBtn = $('#top');
const bar = $('#progress');
addEventListener('scroll', () => {
  topBtn.classList.toggle('show', scrollY > 500);
  bar.style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight) * 100) + '%';
}, { passive: true });
topBtn.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
$('#year').textContent = new Date().getFullYear();

/* ---------- Desktop-only cursor glow ---------- */
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
  const cur = $('#cursor');
  addEventListener('pointermove', e => cur.style.transform = `translate(${e.clientX}px,${e.clientY}px)`, { passive: true });
}
