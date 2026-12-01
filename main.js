/* =====================================================================
   CAROUSEL (generic) — Programs, Team aur Testimonials teeno yahi use karte hain.
   HTML mein: .car > .car-track (cards) + .car-ctrl (prev / next buttons)
   ===================================================================== */
function initCarousel(root) {
  if (!root) return;
  const track = root.querySelector('.car-track');
  const ctrl = root.querySelector('.car-ctrl');
  const prev = root.querySelector('.car-prev');
  const next = root.querySelector('.car-next');
  if (!track) return;
  const step = () => {
    const c = track.firstElementChild;
    if (!c) return track.clientWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return c.getBoundingClientRect().width + gap;
  };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    if (ctrl) ctrl.hidden = max <= 2; // sab cards dikh rahe hon to buttons chhup jate hain
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= max - 2;
  };
  if (prev) prev.addEventListener('click', () => track.scrollBy({
    left: -step(),
    behavior: 'smooth'
  }));
  if (next) next.addEventListener('click', () => track.scrollBy({
    left: step(),
    behavior: 'smooth'
  }));
  track.addEventListener('scroll', () => requestAnimationFrame(update), {
    passive: true
  });
  addEventListener('resize', update);
  update();
}

/* =====================================================================
   TEAM  — yahan naya member add karein (list mein ek { ... }, copy-paste karke).
   Photo /team/ folder mein daalein. Photo na ho to naam ke akshar dikhte hain.

   Fields:
     name, role, photo   -> card par dikhte hain
     bio                 -> card par chhota intro (1-2 line)
     details             -> popup mein label/value list, jaise [['Qualification','M.A. Economics'], ['Experience','8 years']]
     about               -> popup mein poora bio; har paragraph alag string

   Example (poori detail ke saath):
   { name:'Chavi Behl', role:'Founder', photo:'chavi.jpg',
     bio:'Leads Peak Potentia...',
     details:[['Qualification','...'], ['Experience','...'], ['Subjects','...'], ['Email','name@peakpotentia.com']],
     about:['Pehla paragraph...', 'Doosra paragraph...'] }
   ===================================================================== */
const TEAM = [{
    name: 'Chavi Behl',
    role: 'Founder & Chief Academic Officer',
    photo: 'chavi.jpg',
    bio: 'Chavi Behl is a pioneer in the field of education, having dedicated her life to helping students reach their full potential. ',
    details: [],
    about: ['Chavi Behl is a pioneer in the field of education, having dedicated her life to helping students reach their full potential. With over 20 years of experience as a senior school teacher, Vice Principal, and paper checker with both ISC and CBSE board exams, Chavi has honed her skills as an educator and developed a strong understanding of what it takes to help students succeed. Chavi passion for teaching and guiding students began during her time as a postgraduate at The Delhi School of Economics. It was here that she realized that every student has the potential to excel if they are given the right tools and guidance. This realization sparked a lifelong mission for Chavi — to create a process that focuses on helping students discover their hidden talents and abilities.']
  },
  {
    name: 'Pallavi',
    role: 'Head-Tech and Development',
    photo: 'parvati.jpg',
    bio: 'Leads technology, website development, and digital innovation at Peak Potentia.',
    details: [],
    about: ['Leads technology, website development, and digital innovation at Peak Potentia. Focuses on building and managing digital platforms, developing efficient solutions, and driving the organisation’s technology and development initiatives.']
  },
  {
    name: 'Khushboo',
    role: 'Head-Academic and Admin Manager',
    photo: 'mentors.jpg',
    bio: 'Oversees academic operations and administrative activities at Peak Potentia.',
    details: [],
    about: ['Oversees academic operations and administrative activities at Peak Potentia. Focuses on academic planning, programme coordination, student management, and ensuring smooth day-to-day operations.']
  },
  {
    name: 'Rommy',
    role: 'Head - Client Servicing and Business Development',
    photo: 'rommy.png',
    bio: 'Leads client servicing and business development at Peak Potentia.',
    details: [],
    about: ['Rommy Kumari leads client servicing and business development at Peak Potentia, focusing on building meaningful client relationships, fostering strategic partnerships, and identifying new business opportunities. With a client-centric approach and a passion for delivering excellence, she is committed to strengthening client engagement and driving sustainable business growth.']
  }
];

const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('');

function photoInto(box, src, name, avatarClass) {
  box.textContent = '';
  const img = new Image();
  img.src = src;
  img.alt = name;
  img.onerror = () => {
    const a = document.createElement('div');
    a.className = avatarClass;
    a.textContent = initials(name);
    img.replaceWith(a);
  };
  box.appendChild(img);
}

/* ----- Team cards ----- */
const grid = document.getElementById('teamGrid');
const modal = document.getElementById('teamModal');
let lastOpener = null;

function openModal(m, opener) {
  if (!modal) return;
  lastOpener = opener || null;
  photoInto(document.getElementById('tmPhoto'), 'team/' + m.photo, m.name, 'avatar');
  document.getElementById('tmName').textContent = m.name;
  document.getElementById('tmRole').textContent = m.role;

  const dl = document.getElementById('tmDetails');
  dl.textContent = '';
  (m.details || []).forEach(([k, v]) => {
    const dt = document.createElement('dt');
    dt.textContent = k;
    const dd = document.createElement('dd');
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      const a = document.createElement('a');
      a.href = 'mailto:' + v;
      a.textContent = v;
      dd.appendChild(a);
    } else dd.textContent = v;
    dl.append(dt, dd);
  });
  dl.hidden = !dl.children.length;

  const bio = document.getElementById('tmBio');
  bio.textContent = '';
  const paras = (m.about && m.about.length) ? m.about : [m.bio]; // about khali ho to chhota bio dikhta hai
  paras.forEach(t => {
    const p = document.createElement('p');
    p.textContent = t;
    bio.appendChild(p);
  });

  modal.hidden = false;
  document.body.classList.add('no-scroll');
  document.getElementById('tmClose').focus();
}

function closeModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastOpener) lastOpener.focus();
}

if (grid) {
  TEAM.forEach(m => {
    const el = document.createElement('article');
    el.className = 'member';
    el.tabIndex = 0;
    el.setAttribute('role', 'listitem');
    el.setAttribute('aria-label', m.name + ', ' + m.role + '. Open full profile');
    const ph = document.createElement('div');
    ph.className = 'ph';
    photoInto(ph, 'team/' + m.photo, m.name, 'avatar');
    const info = document.createElement('div');
    info.className = 'info';
    info.innerHTML = '<h2></h2><p class="role"></p><p class="bio"></p><span class="more">View full profile</span>';
    info.children[0].textContent = m.name;
    info.children[1].textContent = m.role;
    info.children[2].textContent = m.bio;
    el.append(ph, info);
    el.addEventListener('click', () => openModal(m, el));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(m, el);
      }
    });
    grid.appendChild(el);
  });
}
if (modal) {
  document.getElementById('tmClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  }); // bahar click = band
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') { // focus popup ke andar hi rahe
      const f = [...modal.querySelectorAll('button, a[href]')].filter(x => !x.hidden);
      if (!f.length) return;
      const first = f[0],
        last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* =====================================================================
   STUDENT TESTIMONIALS — yahan naya testimonial add karein.
   Fields: name, detail (class / program / year), text, photo (optional, /testimonials/ folder), rating (1-5, optional)
   NOTE: neeche ke 3 SAMPLE hain, inhe asli student ke testimonials se badal dein.
   ===================================================================== */
const TESTIMONIALS = [{
    name: 'Student Name',
    detail: 'Academic Research, Class 12',
    rating: 5,
    photo: '',
    text: 'Sample testimonial. Replace this with the student\'s own words about their experience with Peak Potentia.'
  },
  {
    name: 'Student Name',
    detail: 'AP Test Preparation, Class 11',
    rating: 5,
    photo: '',
    text: 'Sample testimonial. Replace this with the student\'s own words about their experience with Peak Potentia.'
  },
  {
    name: 'Parent Name',
    detail: 'Parent of a Class 10 student',
    rating: 5,
    photo: '',
    text: 'Sample testimonial. Replace this with the parent\'s own words about their experience with Peak Potentia.'
  }
];
const tGrid = document.getElementById('testiGrid');
if (tGrid) TESTIMONIALS.forEach(t => {
  const f = document.createElement('figure');
  f.className = 'tcard';
  f.setAttribute('role', 'listitem');
  if (t.rating) {
    const s = document.createElement('div');
    s.className = 'stars';
    s.setAttribute('aria-label', t.rating + ' out of 5');
    s.textContent = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
    f.appendChild(s);
  }
  const q = document.createElement('blockquote');
  const qp = document.createElement('p');
  qp.textContent = t.text;
  q.appendChild(qp);
  const cap = document.createElement('figcaption');
  const av = document.createElement('div');
  av.className = 't-av';
  if (t.photo) photoInto(av, 'testimonials/' + t.photo, t.name, 't-av-i');
  else {
    const i = document.createElement('div');
    i.className = 't-av-i';
    i.textContent = initials(t.name);
    av.appendChild(i);
  }
  const w = document.createElement('div');
  const b = document.createElement('b');
  b.textContent = t.name;
  const sp = document.createElement('span');
  sp.textContent = t.detail || '';
  w.append(b, sp);
  cap.append(av, w);
  f.append(q, cap);
  tGrid.appendChild(f);
});

/* ----- carousels start (cards ban jaane ke baad) ----- */
['progCar', 'teamCar', 'testiCar'].forEach(id => initCarousel(document.getElementById(id)));

/* ===== Menu ===== */
const burger = document.getElementById('burger'),
  menu = document.getElementById('menu');
if (burger && menu) {
  burger.addEventListener('click', () => {
    const o = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', o);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  }));
}
document.querySelectorAll('.dd-btn').forEach(b => b.addEventListener('click', e => {
  const d = b.parentElement,
    was = d.classList.contains('open');
  document.querySelectorAll('.dd.open').forEach(x => x.classList.remove('open'));
  if (!was) d.classList.add('open');
  b.setAttribute('aria-expanded', !was);
  e.stopPropagation();
}));
document.addEventListener('click', () => document.querySelectorAll('.dd.open').forEach(d => d.classList.remove('open')));

/* ===== Counters ===== */
const run = el => {
  const t = +el.dataset.count,
    s = el.dataset.suffix || '';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = t + s;
    return;
  }
  const st = performance.now();
  const f = n => {
    const p = Math.min((n - st) / 1500, 1);
    el.textContent = Math.round(t * (1 - Math.pow(1 - p, 3))) + s;
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    run(e.target);
    io.unobserve(e.target);
  }
}), {
  threshold: .5
});
document.querySelectorAll('[data-count]').forEach(c => io.observe(c));

/* ===== Logo rows. Put files in /logos/<slug>.png ; missing file = initials badge =====
   Row 1 scrolls right -> left, Row 2 scrolls left -> right (slow). */
const rowUni = [
  ['harvard', 'Harvard University'],
  ['stanford', 'Stanford University'],
  ['columbia', 'Columbia University'],
  ['uc-berkeley', 'UC Berkeley'],
  ['lse', 'London School of Economics'],
  ['oxford', 'University of Oxford']
];
const rowComp = [
  ['oxford-royale-academy', 'Oxford Royale Academy'],
  ['john-locke', 'John Locke Essay'],
  ['harvard-crimson', 'Harvard Crimson Global Essay'],
  ['essay-minds', 'Essay Minds Underground'],
  ['lsesu-economics', 'LSESU Economics Society'],
  ['royal-commonwealth', 'Royal Commonwealth Society'],
  ['betty-award', 'The Betty Award'],
  ['berkeley-economic-review', 'Berkeley Economic Review'],
  ['harvard-international-review', 'Harvard International Review']
];
/* Logo file .png, .jpg, .jpeg, .webp ya .svg, kuch bhi ho sakti hai. Naam wahi rakhein jo upar list mein hai. */
const LOGO_EXT = ['png', 'jpg', 'jpeg', 'webp', 'svg'];
const logoCache = {};
const findLogo = slug => logoCache[slug] || (logoCache[slug] = new Promise(res => {
  let i = 0;
  const t = () => {
    if (i >= LOGO_EXT.length) return res(null);
    const im = new Image(),
      u = 'logos/' + slug + '.' + LOGO_EXT[i++];
    im.onload = () => res(u);
    im.onerror = t;
    im.src = u;
  };
  t();
}));

function fillLane(id, list) {
  const lane = document.getElementById(id);
  if (!lane) return;
  let half = [];
  while (half.length < 12) half = half.concat(list);
  [...half, ...half].forEach(([slug, name]) => {
    const c = document.createElement('div');
    c.className = 'logo-card';
    const m = document.createElement('div');
    m.className = 'mono'; // neela gola (logo aane tak naam ke akshar)
    m.textContent = name.split(' ').filter(w => /^[A-Z]/.test(w) && w !== 'The').slice(0, 2).map(w => w[0]).join('');
    const l = document.createElement('span');
    l.textContent = name;
    c.append(m, l);
    lane.appendChild(c);
    findLogo(slug).then(u => { // logo mile to gole ke andar aa jata hai
      if (!u) return;
      const img = new Image();
      img.alt = '';
      img.src = u;
      m.textContent = '';
      m.classList.add('has-logo');
      m.appendChild(img);
    });
  });
}
fillLane('lane1', rowUni);
fillLane('lane2', rowComp);