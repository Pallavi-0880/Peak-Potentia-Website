/* =====================================================================
   NOTICES — yahan naya notice add karein (list mein ek { ... } copy-paste).
   Har notice ka apna detail card "Notices & Announcements" section mein banta hai.
   Ticker ya "View all" mein notice par click karne par us card tak page scroll hota hai.

   Fields:
     id          -> chhota unique naam, sirf small letters aur '-' (jaise 'crash-course'). Har notice ka alag.
     date        -> 'YYYY-MM-DD'
     tag         -> chhota label (Register, Admissions, AP, Competitions, Teaching ...)
     title       -> notice ka heading
     text        -> ek line ka summary (ticker aur "View all" mein dikhta hai)
     details     -> detail card ke paragraphs (har paragraph alag string)
     points      -> detail card ke bullet points
     related     -> related program section ka link (jaise '#research')
     relatedText -> us link ka text
   ===================================================================== */
const NOTICES = [{
    id: 'crash-course',
    date: '2026-12-26',
    tag: 'Register',
    title: 'Crash Course',
    text: 'Board Exams. One Focused Crash Course.',
    details: ['Pick your subjects and topics, and learn online, offline and hybrid from anywhere in India.'],
    points: ['8-Day Crash Course 26th Dec 2026 – 8th Jan 2027', 'CBSE X & XII | ICSE X | ISC XII', 'Across India | 💻 Online & Offline | Hybrid Mode'],
    related: '#crash-course',
    relatedText: 'See the more information',
    registerUrl: 'https://peakstudy.in/crash.html'
  },

  {
    id: 'lse-economics-challenges',
    date: '2026-12-27',
    tag: 'Register',
    title: 'LSESU Economics Challenge: registration open',
    text: 'Registration for the LSESU Economics Challenge is now open at Peak Potentia. The last date to register is 27 December 2026.',
    details: ['Registration for the LSESU Economics Challenge is now open at Peak Potentia. The last date to register is 27 December 2026. Focused mentoring is available for the challenge, and we cover over 100 international competitions in total.'],
    points: ['Eligible grades: Grades 9 to 12 (individual entry)', 'Registration closes: 27 Dec 2026', 'Challenge date: 9 Jan 2027', '2–3 focused sessions per competition', 'Argument building, data and structure', 'Review before submission'],
    related: '#lse',
    relatedText: 'See the LSESU Economics Challenge',
    registerUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSe9XR10XpTLyC5i-319kW2lWDGqu1Wo8xCS1WSTkj6IllrXgQ/viewform'

  },
  {
    id: 'test-series',
    date: '2027-12-25',
    tag: 'Register',
    title: 'Test Series: Registration Open',
    text: 'Concept teaching, regular assessments and timed tests across 11 AP subjects.',
details: ['The Board Exam Test Series includes 5 full-length, board-pattern tests of 80 marks each, with a duration of 3 hours per test, helping students practise under real exam conditions and prepare with confidence.'],    points: ['Test series start 10 Jan 2027', 'CBSE X & XII | ICSE X | ISC XII', '5 tests with feedback'],
    // related: '#ap',
    relatedText: '',
    registerUrl: 'https://peakstudy.in/test.html'

  }

  // { id: 'board-classes', date: '2026-10-25', tag: 'Teaching', title: 'Board classes: online, offline and hybrid', text: 'CBSE, ICSE, ISC, IB, IGCSE and A-Levels with regular testing and feedback.', details: [], points: [], related: '#teaching', relatedText: 'Boards covered' }
];

/* "Register" button kahan le jaye (WhatsApp / Google Form) */
const REGISTER_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSeuCGMjbfYVCSJrGelRftIGK8lTxXZ8lecNDu8WnVMGTDPURA/viewform';

/* Ticker ki speed: pixels per second. Kam number = aur dheere (abhi 22). */
const SPEED = 22;

(function () {
  const track = document.getElementById('tickerTrack'),
    view = track && track.parentElement;
  const list = document.getElementById('tickerList');
  const panel = document.getElementById('tickerPanel'),
    openBtn = document.getElementById('tickerAll'),
    closeBtn = document.getElementById('tickerClose');
  if (!track || !list) return;
  const items = [...NOTICES].sort((a, b) => new Date(b.date) - new Date(a.date));
  const short = d => d.getDate() + ' ' + d.toLocaleString('en-GB', {
    month: 'short'
  });
  const isNew = d => {
    const age = (Date.now() - d) / 864e5;
    return age >= 0 && age <= 14;
  };

  // 1) ticker: ek hi line, right -> left, dheere dheere
  const buildLine = track => {
    const view = track.parentElement;
    const addHalf = () => items.forEach(n => {
      const d = new Date(n.date + 'T00:00:00');
      const a = document.createElement('a');
      a.href = '#';
      a.dataset.id = n.id;
      const dt = document.createElement('span');
      dt.className = 'tk-date';
      dt.textContent = short(d);
      const tg = document.createElement('span');
      tg.className = 'tk-tag';
      tg.textContent = n.tag || 'Update';
      const tt = document.createElement('span');
      tt.textContent = n.title;
      a.append(dt, tg, tt);
      track.appendChild(a);
    });
    track.innerHTML = '';
    addHalf();
    let guard = 0;
    while (track.scrollWidth < view.clientWidth * 1.2 && guard++ < 20) addHalf();
    const half = track.scrollWidth;
    [...track.children].forEach(c => {
      const k = c.cloneNode(true);
      k.setAttribute('aria-hidden', 'true');
      k.tabIndex = -1;
      track.appendChild(k);
    });
    const vw = view.clientWidth;
    track.style.setProperty('--tk-vw', vw + 'px'); // pehli baar right kinare se andar aata hai
    track.style.setProperty('--tk-in', Math.max(2, vw / SPEED) + 's');
    track.style.setProperty('--tk-dur', Math.max(40, half / SPEED) + 's'); // phir lagataar right -> left
  };
  buildLine(track);
  let rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => buildLine(track), 250);
  });

  // 2) "View all" panel
  items.forEach(n => {
    const d = new Date(n.date + 'T00:00:00');
    const li = document.createElement('li');
    li.className = 'tp-item';
    li.innerHTML = '<div class="tp-date"><span class="tp-day"></span><span class="tp-mon"></span></div><div><div class="tp-meta"><span class="nb-tag"></span></div><h2></h2><p></p></div>';
    li.querySelector('.tp-day').textContent = d.getDate();
    li.querySelector('.tp-mon').textContent = d.toLocaleString('en-GB', {
      month: 'short'
    }) + ' ' + d.getFullYear();
    const tag = li.querySelector('.nb-tag');
    tag.textContent = n.tag || 'Update';
    tag.classList.add('t-' + String(n.tag || '').toLowerCase());
    if (isNew(d)) {
      const nw = document.createElement('span');
      nw.className = 'nb-new';
      nw.textContent = 'New';
      li.querySelector('.tp-meta').appendChild(nw);
    }
    li.querySelector('h2').textContent = n.title;
    li.querySelector('p').textContent = n.text || '';
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = 'Read details →';
    a.addEventListener('click', e => {
      e.preventDefault();
      close();
      openNotice(n.id, openBtn);
    });
    li.lastElementChild.appendChild(a);
    list.appendChild(li);
  });

  function close() {
    panel.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
  }
  openBtn.addEventListener('click', e => {
    e.stopPropagation();
    const o = panel.hidden;
    panel.hidden = !o;
    openBtn.setAttribute('aria-expanded', String(o));
  });
  closeBtn.addEventListener('click', close);
  panel.addEventListener('click', e => e.stopPropagation());
  document.addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });

  // 3) Notice popup: ticker ya "View all" mein click karne par yahin poori detail khulti hai
  track.addEventListener('click', e => {
    const a = e.target.closest('a[data-id]');
    if (!a) return;
    e.preventDefault();
    openNotice(a.dataset.id, a);
  });
  const modal = document.getElementById('noticeModal');
  let opener = null;
  const el = (t, c, x) => {
    const n = document.createElement(t);
    if (c) n.className = c;
    if (x) n.textContent = x;
    return n;
  };

  function openNotice(id, from) {
    const n = NOTICES.find(x => x.id === id);
    if (!n || !modal) return;
    opener = from || document.activeElement;
    const d = new Date(n.date + 'T00:00:00');
    const meta = document.getElementById('nmMeta');
    meta.textContent = '';
    meta.append(el('span', 'nb-tag t-' + String(n.tag || '').toLowerCase(), n.tag || 'Update'),
      el('span', 'nd-date', d.getDate() + ' ' + d.toLocaleString('en-GB', {
        month: 'long'
      }) + ' ' + d.getFullYear()));
    if (isNew(d)) meta.appendChild(el('span', 'nb-new', 'New'));
    document.getElementById('nmTitle').textContent = n.title;
    const txt = document.getElementById('nmText');
    txt.textContent = '';
    ((n.details && n.details.length) ? n.details : [n.text || '']).forEach(t => txt.appendChild(el('p', '', t)));
    const ul = document.getElementById('nmPoints');
    ul.textContent = '';
    ul.hidden = !(n.points && n.points.length);
    (n.points || []).forEach(t => ul.appendChild(el('li', '', t)));
    const act = document.getElementById('nmActions');
    act.textContent = '';
        const reg = el('a', 'btn btn-gold', n.registerText || 'Register now');
    reg.href = n.registerUrl || REGISTER_URL;
    reg.target = '_blank';
    reg.rel = 'noopener';
    act.appendChild(reg);
    if (n.related) {
      const r = el('a', 'btn btn-ghost', n.relatedText || 'Learn more');
      r.href = n.related;
      r.addEventListener('click', closeNotice);
      act.appendChild(r);
    }
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    document.getElementById('nmClose').focus();
  }

  function closeNotice() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (opener && opener.focus) opener.focus();
  }
  if (modal) {
    document.getElementById('nmClose').addEventListener('click', closeNotice);
    modal.addEventListener('click', e => {
      if (e.target === modal) closeNotice();
    });
    document.addEventListener('keydown', e => {
      if (modal.hidden) return;
      if (e.key === 'Escape') closeNotice();
      if (e.key === 'Tab') {
        const f = [...modal.querySelectorAll('button, a[href]')];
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
})();