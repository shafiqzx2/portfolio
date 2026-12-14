/* নিজের তথ্য এখানে বসান। খালি রাখলে বাটন দেখাবে না। */
const ME = {
  linkedin: 'https://www.linkedin.com/in/shafiq-st/',
  facebook: 'https://www.facebook.com/shafiqul.0018',
  github: 'https://github.com/shafiqzx2',
  email: 'shafiqzx2@gmail.com',
  phone: '+8801864779975',
  youtube: 'https://www.youtube.com/@shafiqulislam478',
  volunteer: 'SHAFIQUL_ISLAM_VOLUNTEER_EXP.pdf',
  photo: 'a.png',
  cv: 'shafiqul_islam_cv.pdf'        // ঠিকানা ও রেফারেন্স ছাড়া পাবলিক সিভি, যেমন: 'cv.pdf'
};

/* প্রতিটি লেখা: [বাংলা, English] */
let L = 0; // 0 = বাংলা, 1 = English
const t = (bn, en) => L ? en : bn;
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
};
L = store.get('lang') === 'en' ? 1 : 0;
const root = document.documentElement;
root.dataset.theme = store.get('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

const tags = a => `<div class="tags">${a.map(x => `<span>${x}</span>`).join('')}</div>`;
const rank = (big, title, text) => `<div class="rank"><b>${big}</b><div><h3>${title}</h3><p>${text}</p></div></div>`;
const item = (title, text) => `<div class="item"><h3>${title}</h3><p>${text}</p></div>`;
const box = (title, list) => `<div class="box"><h3>${title}</h3>${tags(list)}</div>`;
const link = (url, label, main) => url ? `<a class="btn ${main?'main':''}" href="${url}" target="_blank" rel="noopener">${label}</a>` : '';
const links = () => link(ME.linkedin,'LinkedIn') + link(ME.facebook,'Facebook') + link(ME.github,'GitHub') + link(ME.email && 'mailto:'+ME.email, t('ইমেইল','Email')) + link(ME.cv, t('সিভি দেখুন','View CV'), 1);
const CERT = 'https://www.grameenphone.academy/cert/';
const certs = [
 ['AI-Pro Aptitude Hacks',2026,'75128e61214e'],['Canva for Presentations',2026],['Network Smarter with AI',2026],
 ['AI & Machine Learning Fundamentals',2026],['Facebook Marketing Course',2026,'b6c1ba4ced4e'],['Sharpen Your Interview Skills',2025],
 ['AWS Cloud Technical Essentials',2024,'8d81e577a4ef'],['Research Nutshell (Module 1)',2024,'4be7d2cd28e7'],['Career Launchpad',2024,'a9a40492346f'],
 ['Digital Accounting with QuickBooks',2024],['Introduction to WordPress',2023,'b7ef6bec950f'],['WordPress Installation',2023,'9b00e62d5e06'],
 ['Visual Identity Graphic Design',2023,'479d573aa21e'],['MS Excel: Beginner to Advanced',2023,'93b40bc0ee5f'],['MS PowerPoint Advanced',2023,'20ed09d5a4a2'],
 ['Professional Content Writing',2023],['CV Writing for Professionals',2023],['Online Safety',2023]
];
const card = (badge, title, text) => `<div class="box"><b class="badge">${badge}</b><h3>${title}</h3><p>${text}</p></div>`;

function page(){
  root.lang = L ? 'en' : 'bn';
  return `
<header><div class="wrap"><a class="logo" href="#top">${t('শফিকুল','Shafiqul')}</a><nav>
  <a href="#wins">${t('অর্জন','Achievements')}</a><a href="#projects">${t('প্রজেক্ট','Projects')}</a><a href="#club">${t('উদ্যোগ','Initiative')}</a><a href="#research">${t('গবেষণা','Research')}</a><a href="#journey">${t('অভিজ্ঞতা','Experience')}</a>
  <a href="#certs">${t('সার্টিফিকেট','Certificates')}</a><a href="#game">${t('গেম','Game')}</a><a href="#skills">${t('দক্ষতা','Skills')}</a><a href="#contact">${t('যোগাযোগ','Contact')}</a></nav></div></header>
<main class="wrap" id="top">
<div class="hero">
  <div>
    <div class="who" data-open="me" role="button" tabindex="0" title="${t('ক্লিক করে দেখুন','Click to view')}">
      <span class="face"><img src="${ME.photo}" alt="${t('শফিকুল ইসলাম','Shafiqul Islam')}" onerror="this.parentNode.remove()"></span>
      <h1>${t('শফিকুল ইসলাম','Shafiqul Islam')}</h1>
    </div>
    <small class="hint">${t('ছবিতে ট্যাপ করুন','Tap the photo')}</small>
    <p class="role">${t('সিএসই গ্র্যাজুয়েট, সাউথইস্ট ইউনিভার্সিটি','CSE graduate, Southeast University')}</p>
    <p class="tagline">${t('প্রযুক্তিপ্রেমী, নতুন উদ্ভাবনের খোঁজে।','Tech enthusiast, always exploring innovation.')}</p>
    <div class="btns">${link(ME.cv, t('সিভি দেখুন','View CV'), 1)}<a class="btn" href="#contact">${t('যোগাযোগ','Contact me')}</a></div>
  </div>
  <div class="lab">
    <h2>${t('মেশিনকে শেখান','Teach the machine')}</h2>
    <p>${t('একটি রঙ বেছে বক্সে ট্যাপ করুন। একটি ছোট নিউরন সঙ্গে সঙ্গে দুই দল আলাদা করতে শিখবে।','Pick a colour and tap inside the box. A tiny neuron learns live to separate the two groups.')}</p>
    <canvas id="cv" width="480" height="360" aria-label="Machine learning demo"></canvas>
    <div class="row">
      <button data-c="1" aria-pressed="true">${t('নীল বিন্দু','Blue point')}</button>
      <button data-c="0" aria-pressed="false">${t('হলুদ বিন্দু','Yellow point')}</button>
      <button id="clr">${t('নতুন করে','Reset')}</button>
      <output id="acc"></output>
    </div>
  </div>
</div>

<section id="wins"><h2>${t('অর্জন','Achievements')}</h2><div class="grid">
  ${card(t('সারা বাংলাদেশ','Nationwide'), 'Most Promising Award', t('ফাউন্ডিং ভাইস চেয়ার থাকাকালে আমাদের IEEE Computer Society চ্যাপ্টারের সঙ্গে অর্জন।','Earned with our IEEE Computer Society chapter while I was Founding Vice Chair.'))}
  ${card(t('টপ ৫০','Top 50'), 'SOLVIO AI Hackathon', t('সেরা ৫০ দলের মধ্যে আমাদের দল।','Our team placed in the top 50.'))}
  ${card(t('টপ ২০০','Top 200'), 'AI Builder Congress', t('১০০০ দলের মধ্যে সেরা ২০০-তে।','Top 200 out of 1,000 teams.'))}
</div></section>

<section id="projects"><h2>${t('প্রজেক্ট','Projects')}</h2><div class="grid">
  <div class="box"><h3>BloodConnect</h3><p>${t('রক্তের গ্রুপ ও এলাকা দিয়ে রক্তদাতা খোঁজা, অনুরোধ পোস্ট ও স্ট্যাটাস দেখার প্ল্যাটফর্ম।','Find blood donors by group and location, post requests and track their status.')}</p>${tags(['PHP','SQL','JavaScript'])}</div>
  <div class="box"><h3>Car Parking Management</h3><p>${t('খালি জায়গা, গাড়ির প্রবেশ-প্রস্থান, টিকিট, ইনভয়েস ও আয়ের রিপোর্ট।','Tracks spaces and vehicle entry and exit, issues tickets and invoices, reports revenue.')}</p>${tags(['Java','FXML','SQL'])}</div>
  <div class="box"><h3>${t('থিসিস: ক্যান্সার প্রেডিকশন','Thesis: cancer prediction')}</h3><p>${t('ক্লিনিক্যাল ডেটা থেকে খাদ্যনালীর ক্যান্সার অনুমান নিয়ে গবেষণা।','Predicting esophageal cancer from clinical data.')}</p>${tags(['LightGBM','SHAP','LIME'])}</div>
</div>
<div class="btns">${link('https://drive.google.com/drive/folders/17-L8A4F-EuvohVge-R1idwRYiGVoWCiG?usp=sharing', t('সব প্রজেক্ট ফাইল','All project files'))}</div></section>

<section id="club"><h2>${t('কমিউনিটি উদ্যোগ','Community initiative')}</h2><div class="box club" data-open="club">
  <b class="badge">${t('পরিকল্পনা পর্যায়ে','In the planning stage')}</b>
  <h3>Science & AI Innovation Club</h3>
  <p>${t('শরীয়তপুরের ডামুড্যার মডেরহাটে তরুণদের জন্য বিনামূল্যে কম্পিউটার, বিজ্ঞান, কোডিং ও এআই শেখার একটি উদ্যোগ।','An initiative to offer young people in Moderhat, Damudya, Shariatpur free learning in computers, science, coding and AI.')}</p>
  ${tags([t('বিনামূল্যে শেখা','Free learning'), t('বিজ্ঞান ও কোডিং','Science and coding'), t('দায়িত্বশীল এআই','Responsible AI')])}
  <p class="ask">${t('এই উদ্যোগে সাহায্য করতে বা একসাথে কাজ করতে চান?','Would you like to help or work together on this?')}</p>
  <button class="btn main" type="button" data-open="club">${t('ভেতরে ঘুরে দেখুন','Look inside')}</button>
  <a class="btn" href="#contact">${t('যোগাযোগ করুন','Get in touch')}</a>
</div></section>

<section id="research"><h2>${t('গবেষণা','Research')}</h2><div class="grid">
  ${card('Elsevier · Intelligent Hospital','Interpretable LightGBM framework for predicting esophageal cancer',t('সহ-লেখক','Co-author'))}
  ${card('IEEE · QPAIN 2026','Explainable ML for early esophageal cancer prediction using SHAP and LIME',t('সহ-লেখক','Co-author'))}
  ${card(t('রিভিউতে · ECCE 2027','Under review · ECCE 2027'),'Explainable multi-class sleep disorder screening',t('সহ-লেখক','Co-author'))}
</div></section>

<section id="journey"><h2>${t('অভিজ্ঞতা ও নেতৃত্ব','Experience and leadership')}</h2><div class="line">
  ${item('AIA Home Solutions BD', t('ওয়েব ও টেকনিক্যাল সাপোর্ট ইন্টার্ন, জুলাই–নভেম্বর ২০২৬। কারিগরি সহায়তা এবং ওয়েবসাইট ও ব্যাকএন্ড আপডেট।','Web and Technical Support Engineer (Intern), Jul–Nov 2026. Technical support and website and backend updates.'))}
  ${item('IEEE Computer Society SEU SBC', t('চেয়ারপারসন (এপ্রিল ২০২৬ থেকে); ফাউন্ডিং ভাইস চেয়ার (ফেব্রুয়ারি ২০২৫ – এপ্রিল ২০২৬)।','Chairperson (April 2026 to present); Founding Vice Chair (Feb 2025 to April 2026).'))}
  ${item('Team SPARK, IEEE CS Bangladesh Chapter', t('গ্রাফিক্স ও ডিজাইন টিম মেম্বার: প্রচারণার ডিজাইন, ব্যানার ও ব্র্যান্ডিং।','Graphics and Design Team Member: promotional visuals, event banners and branding.'))}
  ${item('Southeast Computer Club', t('সাব-এক্সিকিউটিভ মেম্বার, ২০২৩–২০২৫। ওয়ার্কশপ, সেমিনার ও প্রতিযোগিতা আয়োজন।','Sub-Executive Member, 2023–2025. Workshops, seminars and competitions.'))}
  ${item('IEEE BECITHCON, WIECON-ECE, COMPAS', t('কনফারেন্স ভলান্টিয়ার (২০২৪ ও ২০২৬)।','Conference volunteer (2024 and 2026).'))}
  ${item('Daraz (third-party project)', t('ফ্রিল্যান্স মার্কেটিং অ্যাসোসিয়েট, ২০১৯–২০২০। ক্যাম্পেইন প্রচার এবং গ্রাহকদের অর্ডার ও পেমেন্টে সহায়তা।','Freelance Marketing Associate, 2019–2020. Promoted campaigns and helped customers order and pay.'))}
  ${item('Campus Ambassador', t('Shomvob, ICT Olympiad Bangladesh, Oraimo Bangladesh।','Shomvob, ICT Olympiad Bangladesh and Oraimo Bangladesh.'))}
</div><p><a href="${ME.volunteer}">${t('ভলান্টিয়ার অভিজ্ঞতার ফাইল','Volunteer experience file')}</a></p></section>

<section id="skills"><h2>${t('দক্ষতা','Skills')}</h2><div class="grid">
  ${box(t('সফটওয়্যার ইঞ্জিনিয়ারিং','Software engineering'), [t('সফটওয়্যার ডেভেলপমেন্ট','Software development'), t('ওয়েব ডেভেলপমেন্ট','Web development'), 'OOP', 'Database'])}
  ${box(t('অপারেশন','Operations'), [t('ই-কমার্স ম্যানেজমেন্ট','E-commerce management'), t('টিম ম্যানেজমেন্ট','Team management'), t('সমন্বয়','Coordination')])}
  ${box(t('প্রযুক্তি','Technology'), [t('আইটি সাপোর্ট','IT support'), 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Python', 'C++', 'Java', 'SQL', 'Django', 'WordPress'])}
  ${box(t('মেশিন লার্নিং ও ক্লাউড','Machine learning and cloud'), ['Machine learning', 'Deep learning basics', 'AWS essentials'])}
  ${box(t('সৃজনশীলতা','Creative'), [t('গ্রাফিক ডিজাইন','Graphic design'), t('দ্রুত শেখা','Quick learner'), t('মানিয়ে নেওয়া','Adaptability')])}
</div></section>

<section><h2>${t('শিক্ষা ও কোর্স','Education and courses')}</h2><div class="grid">
  <div class="box"><h3>${t('বিএসসি ইন সিএসই, ২০২৬','BSc in CSE, 2026')}</h3><p>${t('সাউথইস্ট ইউনিভার্সিটি, CGPA ৩.৭০ / ৪.০০','Southeast University, CGPA 3.70 / 4.00')}</p></div>
  <div class="box"><h3>${t('এইচএসসি (বিজ্ঞান), ২০১৯','HSC (Science), 2019')}</h3><p>${t('সৈয়দ আবুল হোসেন ইউনিভার্সিটি কলেজ','Syed Abul Hossain University College')}</p></div>
  <div class="box"><h3>${t('এসএসসি (বিজ্ঞান), ২০১৭','SSC (Science), 2017')}</h3><p>${t('চরমালগাঁও হাই স্কুল, GPA ৫.০০','Charmalgaon High School, GPA 5.00')}</p></div>
</div>
${tags(['Web Design, Creative IT Institute (2022)','National Youth Career Carnival (2021)'])}</section>

<section id="certs"><h2>${t('সার্টিফিকেট','Certificates')}</h2>
  <p class="note">Grameenphone Academy. ${t('↗ চিহ্ন থাকলে সার্টিফিকেট দেখা যাবে।','Items marked ↗ open the certificate.')}</p>
  <ul class="certs">${certs.map(([n,y,id]) => `<li>${id ? `<a href="${CERT+id}" target="_blank" rel="noopener">${n} ↗</a>` : `<span>${n}</span>`}<small>${y}</small></li>`).join('')}</ul></section>

<section id="game"><h2>${t('প্যাকেট রাউটিং গেম','Packet routing game')}</h2><div class="box">
  <p>${t('S থেকে D পর্যন্ত সবচেয়ে কম ল্যাটেন্সির পথ খুঁজুন। পাশের নোডে ট্যাপ করুন।','Find the lowest-latency path from S to D. Tap a neighbouring node.')}</p>
  <svg id="net" viewBox="0 0 600 260" role="group" aria-label="Network"></svg>
  <p id="msg" aria-live="polite"></p><button class="btn" id="round">${t('নতুন নেটওয়ার্ক','New network')}</button></div></section>

<section id="contact"><h2>${t('আমাকে ইমেইল করুন','Email me')}</h2>
  <form class="box mail" action="https://formsubmit.co/${ME.email}" method="POST" target="_blank">
    <input type="hidden" name="_subject" value="Portfolio message">
    <label>${t('আপনার নাম','Your name')}<input name="name" required autocomplete="name"></label>
    <label>${t('আপনার ইমেইল','Your email')}<input name="email" type="email" required autocomplete="email"></label>
    <label class="full">${t('বার্তা','Message')}<textarea name="message" rows="5" required></textarea></label>
    <button class="btn main">${t('বার্তা পাঠান','Send message')}</button>
  </form>
  <div class="btns">${links()}</div></section>
</main>
<footer>© ${new Date().getFullYear()} ${t('শফিকুল ইসলাম','Shafiqul Islam')}</footer>`;
}

/* ---------- ছোট নিউরন (logistic regression) ---------- */
const seed = () => [[-.6,.4,1],[-.4,.6,1],[-.7,.1,1],[.5,-.4,0],[.6,-.1,0],[.3,-.6,0]];
let pts = seed(), w = [0,0,0], color = 1;
const guess = (x,y) => 1 / (1 + Math.exp(-(w[0]*x + w[1]*y + w[2])));
function train(){
  for (let i = 0; i < 4; i++) pts.forEach(([x,y,c]) => {
    const e = c - guess(x,y);
    w[0] += .08*e*x; w[1] += .08*e*y; w[2] += .08*e;
  });
}
function draw(){
  const cv = document.getElementById('cv'), g = cv.getContext('2d');
  train(); g.clearRect(0,0,480,360);
  for (let i = 0; i < 24; i++) for (let j = 0; j < 18; j++) {
    g.globalAlpha = .18; g.fillStyle = guess(i/12-1+1/24, j/9-1+1/18) > .5 ? '#4b6bff' : '#f2a100';
    g.fillRect(i*20, j*20, 19, 19);
  }
  g.globalAlpha = 1;
  pts.forEach(([x,y,c]) => {
    g.beginPath(); g.arc((x+1)*240, (y+1)*180, 9, 0, 7);
    g.fillStyle = c ? '#4b6bff' : '#f2a100'; g.fill();
    g.lineWidth = 3; g.strokeStyle = '#fff'; g.stroke();
  });
  const ok = pts.filter(([x,y,c]) => (guess(x,y) > .5) == c).length;
  const pc = pts.length ? Math.round(ok / pts.length * 100) : 0;
  document.getElementById('acc').textContent = t('সঠিকতা: ','Accuracy: ') + pc.toLocaleString(L ? 'en' : 'bn-BD') + '%';
}

/* ---------- পেজ তৈরি ---------- */
const app = document.getElementById('app');
app.insertAdjacentHTML('beforebegin', `
<button class="cord" type="button"><i></i><span class="orb"></span></button>
<div class="lang" role="group" aria-label="Language"><button data-l="0">বাংলা</button><button data-l="1">EN</button></div>`);
const cord = document.querySelector('.cord');

function render(){
  app.innerHTML = page();
  document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === L));
  app.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.c === color));
  label(); draw(); net();
}
function label(){
  const dark = root.dataset.theme === 'dark';
  cord.querySelector('.orb').innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (dark
    ? '<path d="M20 14.5A8.5 8.5 0 0 1 9.500 4a8.5 8.5 0 1 0 10.500 10.500z"/>'
    : '<circle cx="12" cy="12" r="4.500"/><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2.100 2.100M17.300 17.300l2.100 2.100M4.600 19.400l2.100-2.100M17.300 6.700l2.100-2.100"/>') + '</svg>';
  cord.title = t('দড়ি টেনে মোড বদলান','Pull the cord to change mode');
  cord.setAttribute('aria-label', cord.title);
}
function flip(){
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  store.set('theme', root.dataset.theme); label();
}

/* দড়ি: ওপরে আটকানো থাকে, টানলে লম্বা হয় */
const rope = cord.querySelector('i');
let start = null, pull = 0;
cord.addEventListener('pointerdown', e => { start = e.clientY; pull = 0; cord.setPointerCapture(e.pointerId); cord.classList.add('drag'); });
cord.addEventListener('pointermove', e => {
  if (start === null) return;
  pull = Math.max(0, Math.min(innerHeight * .6, e.clientY - start));
  rope.style.height = 56 + pull + 'px';
});
const release = () => { start = null; cord.classList.remove('drag'); rope.style.height = ''; };
cord.addEventListener('pointerup', () => { if (start !== null && (pull > 40 || pull < 6)) flip(); release(); });
cord.addEventListener('pointercancel', release);
cord.addEventListener('click', e => { if (e.detail === 0) flip(); });

/* ---------- প্যাকেট রাউটিং গেম ---------- */
const XY = [[40,130],[170,45],[170,215],[300,130],[430,45],[430,215],[560,130]];
const EDGE = [[0,1],[0,2],[1,3],[2,3],[1,4],[2,5],[3,4],[3,5],[4,6],[5,6]];
let cost, path = [0];
const newRound = () => { cost = EDGE.map(() => 1 + Math.floor(Math.random() * 9)); path = [0]; };
const edgeOf = (a,b) => EDGE.findIndex(([x,y]) => (x===a && y===b) || (x===b && y===a));
function best(){
  const d = XY.map((_,i) => i ? Infinity : 0);
  for (let k = 0; k < 7; k++) EDGE.forEach(([a,b],i) => { d[b] = Math.min(d[b], d[a]+cost[i]); d[a] = Math.min(d[a], d[b]+cost[i]); });
  return d[6];
}
function net(){
  const last = path[path.length-1], used = path.slice(1).map((n,i) => edgeOf(path[i], n));
  const total = used.reduce((sum,i) => sum + cost[i], 0);
  const num = n => n.toLocaleString(L ? 'en' : 'bn-BD');
  document.getElementById('net').innerHTML = EDGE.map(([a,b],i) => {
    const [x,y] = XY[a], [u,v] = XY[b];
    return `<line class="${used.includes(i)?'on':''}" x1="${x}" y1="${y}" x2="${u}" y2="${v}"/><text class="ms" x="${(x+u)/2}" y="${(y+v)/2-5}">${num(cost[i])}ms</text>`;
  }).join('') + XY.map(([x,y],i) => `<g data-n="${i}" tabindex="0" role="button" class="${path.includes(i)?'on':''}"><circle cx="${x}" cy="${y}" r="22"/><text x="${x}" y="${y+6}">${i===0?'S':i===6?'D':i}</text></g>`).join('');
  const min = best();
  document.getElementById('msg').textContent = last !== 6 ? t('ল্যাটেন্সি: ','Latency: ') + num(total) + ' ms'
    : total === min ? t('দারুণ! এটাই সবচেয়ে দ্রুত পথ: ','Excellent! This is the fastest route: ') + num(total) + ' ms'
    : t(`প্যাকেট পৌঁছেছে ${num(total)} ms-এ, সেরা পথ ${num(min)} ms।`, `Delivered in ${total} ms. The best route takes ${min} ms.`);
}
function hop(n){
  const last = path[path.length-1];
  if (n === 0) path = [0];
  else if (last !== 6 && !path.includes(n) && edgeOf(last,n) >= 0) path.push(n);
  net();
}
document.addEventListener('keydown', e => {
  const g = e.target.closest && e.target.closest('[data-n]');
  if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const n = g.dataset.n; hop(+n); document.querySelector(`[data-n="${n}"]`).focus(); }
});

/* ---------- ব্যাকগ্রাউন্ড নেটওয়ার্ক ---------- */
function background(){
  const c = document.createElement('canvas'); c.id = 'bg'; c.setAttribute('aria-hidden','true'); document.body.prepend(c);
  const g = c.getContext('2d'); let nodes = [], W = 0, H = 0;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const size = () => {
    if (W === innerWidth && Math.abs(H - innerHeight) < 150) return;
    W = c.width = innerWidth; H = c.height = innerHeight;
    nodes = Array.from({length: Math.min(70, Math.round(W*H/17000))}, () => ({x:Math.random()*W, y:Math.random()*H, vx:Math.random()*.4-.2, vy:Math.random()*.4-.2}));
  };
  const tick = time => {
    const color = getComputedStyle(root).getPropertyValue('--blue');
    g.clearRect(0,0,W,H); g.fillStyle = g.strokeStyle = color;
    nodes.forEach((a,i) => {
      if (!still) { a.x = (a.x + a.vx + W) % W; a.y = (a.y + a.vy + H) % H; }
      g.globalAlpha = .45; g.beginPath(); g.arc(a.x, a.y, 2.5, 0, 7); g.fill();
      nodes.slice(i+1).forEach((b,j) => {
        const d = Math.hypot(a.x-b.x, a.y-b.y);
        if (d > 140) return;
        g.globalAlpha = (1 - d/140) * .3; g.beginPath(); g.moveTo(a.x,a.y); g.lineTo(b.x,b.y); g.stroke();
        if ((i+j) % 9 === 0) { const k = (time/1600 + i*.13) % 1; g.globalAlpha = .7; g.fillRect(a.x+(b.x-a.x)*k-2, a.y+(b.y-a.y)*k-2, 4, 4); }
      });
    });
    if (!still) requestAnimationFrame(tick);
  };
  addEventListener('resize', size); size(); requestAnimationFrame(tick);
}

document.addEventListener('click', e => {
  const d = e.target.dataset || {};
  if (d.l !== undefined) { L = +d.l; store.set('lang', L ? 'en' : 'bn'); render(); }
  if (d.c !== undefined) { color = +d.c; app.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b === e.target)); }
  const n = e.target.closest('[data-n]'); if (n) hop(+n.dataset.n);
  if (e.target.id === 'round') { newRound(); net(); }
  if (e.target.id === 'clr') { pts = seed(); w = [0,0,0]; draw(); }
  if (e.target.id === 'cv') {
    const r = e.target.getBoundingClientRect();
    pts.push([(e.clientX-r.left)/r.width*2-1, (e.clientY-r.top)/r.height*2-1, color]);
    for (let i = 0; i < 30; i++) train();
    draw();
  }
});
for (let i = 0; i < 30; i++) train();
newRound();
render();
background();

/* ---------- পপ-আপ ভিজুয়ালাইজেশন ---------- */
const dlg = document.createElement('dialog');
document.body.append(dlg);
function show(title, body){
  dlg.innerHTML = `<button class="x" type="button" aria-label="${t('বন্ধ করুন','Close')}">✕</button><h2>${title}</h2>${body}`;
  dlg.showModal(); dlg.scrollTop = 0;
}

function room(){
  const desk = (x,i) => `<g transform="translate(${x} 225)"><g class="bob" style="animation-delay:-${i*.7}s"><circle cx="45" cy="6" r="15" fill="#c98e66"/><path d="M20 62q0-40 25-40t25 40z" fill="${['#2747d6','#0f9f85','#d9672f'][i]}"/></g>
    <rect x="20" y="24" width="50" height="34" rx="4" fill="#10142b"/><path class="code" d="M27 33h24M27 41h34M27 49h18" style="animation-delay:-${i*.5}s"/>
    <rect y="58" width="90" height="9" rx="3" fill="#a9825a"/><path d="M8 67v33M82 67v33" stroke="#7d5c3c" stroke-width="5"/></g>`;
  return `<svg class="room" viewBox="0 0 600 340" role="img" aria-label="${t('ক্লাব ঘরের কল্পিত চিত্র','Concept drawing of the club room')}">
    <rect width="600" height="270" fill="#dfe8fb"/><rect y="270" width="600" height="70" fill="#c9b79c"/>
    <text x="300" y="30" text-anchor="middle" class="sign">Science &amp; AI Innovation Club</text>
    <rect x="30" y="52" width="100" height="90" rx="8" fill="#8fc7ff" stroke="#fff" stroke-width="6"/><circle class="bob" cx="104" cy="78" r="13" fill="#ffc21a"/><path d="M30 130q30-30 55-8t45-6v26H30z" fill="#4f9d5b"/>
    <rect x="175" y="50" width="240" height="115" rx="8" fill="#fff" stroke="#56627a" stroke-width="4"/>
    <path class="wire" d="M215 80L290 70L365 105M215 80L290 110L365 105M215 135L290 110M215 135L290 150L365 105M215 80L290 150M215 135L290 70"/>
    ${[[215,80],[215,135],[290,70],[290,110],[290,150],[365,105]].map(([x,y],i) => `<circle class="neuron" cx="${x}" cy="${y}" r="8" style="animation-delay:-${i*.3}s"/>`).join('')}
    <g class="bob"><circle cx="447" cy="112" r="16" fill="#c98e66"/><path d="M425 215v-55q0-30 22-30t22 30v55z" fill="#14213d"/><path d="M430 150l-30-22" stroke="#14213d" stroke-width="8" stroke-linecap="round"/></g>
    <g transform="translate(530 75)" fill="none" stroke="#2747d6" stroke-width="4"><path class="wifi" d="M-14 0q14-14 28 0"/><path class="wifi" d="M-26-10q26-26 52 0" style="animation-delay:.4s"/><rect x="-24" y="10" width="48" height="16" rx="5" fill="#14213d" stroke="none"/></g>
    ${[40,200,360].map(desk).join('')}
    <g class="bot"><g transform="translate(490 262)"><rect width="52" height="38" rx="10" fill="#f2a100"/><circle cx="17" cy="17" r="6" fill="#fff"/><circle cx="36" cy="17" r="6" fill="#fff"/><path d="M26 0v-14" stroke="#56627a" stroke-width="3"/><circle cx="26" cy="-16" r="4" fill="#e5484d"/><circle cx="12" cy="42" r="7" fill="#14213d"/><circle cx="40" cy="42" r="7" fill="#14213d"/></g></g>
  </svg>`;
}
function openClub(){
  const steps = [
    ['🚪',t('যুক্ত হওয়া','Join'),t('আগ্রহ আর শুরুর দক্ষতা বোঝা','Understand interests and starting skills')],
    ['📘',t('শেখা','Learn'),t('বেসিক কম্পিউটার, বিজ্ঞান ও এআই','Basic computing, science and AI')],
    ['🛠️',t('চর্চা','Practise'),t('শেয়ার করা কম্পিউটারে হাতে-কলমে কাজ','Hands-on work on shared computers')],
    ['🚀',t('বানানো ও ভাগ করা','Build and share'),t('ছোট প্রজেক্ট, চ্যালেঞ্জ, একে অন্যকে শেখানো','Small projects, challenges, peer learning')]
  ];
  show('Science &amp; AI Innovation Club', `${room()}
    <p class="note">${t('পরিকল্পনার কল্পিত চিত্র। নিয়মিত ল্যাব এখনো চালু হয়নি।','A concept drawing of the plan. The regular lab is not open yet.')}</p>
    <h3>${t('কীভাবে চলবে','How it will work')}</h3>
    <ol class="flow">${steps.map(([i,a,b],n) => `<li style="animation-delay:${n*1.5}s"><span>${i}</span><b>${a}</b><small>${b}</small></li>`).join('')}</ol>
    <h3>${t('কাদের জন্য','Who it is for')}</h3>
    ${tags([t('স্কুল, কলেজ ও মাদ্রাসার শিক্ষার্থী','School, college and madrasa students'),t('প্রাতিষ্ঠানিক শিক্ষার বাইরের তরুণ','Young people outside formal education'),t('খরচ বহন করতে না পারা শিক্ষার্থী','Learners who cannot afford training'),t('নতুন কম্পিউটার ব্যবহারকারী','Computer beginners')])}
    <h3>${t('কী শেখানো হবে','What will be taught')}</h3>
    ${tags([t('কম্পিউটার বেসিক ও অনলাইন নিরাপত্তা','Computer basics and online safety'),t('বিজ্ঞান ও কোডিং','Science and coding'),t('এআই ও ডিজিটাল সাক্ষরতা','AI and digital literacy'),t('উদ্ভাবনী প্রজেক্ট','Innovation projects')])}
    <h3>${t('প্রস্তাবিত কাঠামো','Proposed structure')}</h3>
    ${tags([t('ক্লাব সমন্বয়','Club coordination'),t('শেখা ও মেন্টর','Learning and mentors'),t('টেকনিক্যাল ও ল্যাব','Technical and lab'),t('কমিউনিটি ও তহবিল ব্যবস্থাপনা','Community and funds')])}`);
}

/* ঘূর্ণায়মান মানব অবয়ব: বিন্দু দিয়ে তৈরি ৩ডি মডেল */
function body3d(){
  const pts = [], add = (cx,y1,y2,r1,r2,n) => { for (let i = 0; i < n; i++){ const k = i/n, a = i*2.4, r = r1+(r2-r1)*k; pts.push([cx(k)+Math.cos(a)*r, y1+(y2-y1)*k, Math.sin(a)*r*.75]); } };
  for (let i = 0; i < 130; i++){ const y = 1 - 2*(i+.5)/130, r = Math.sqrt(1-y*y), a = i*2.4; pts.push([Math.cos(a)*r*27, -135+y*31, Math.sin(a)*r*27]); }
  add(() => 0,-102,-90,11,11,20); add(() => 0,-90,20,48,30,260);
  for (const d of [-1,1]){ add(k => d*(52+22*k),-82,35,12,6,90); add(k => d*(19+9*k),22,165,17,7,130); }
  return pts;
}
function openMe(){
  show(t('শফিকুল ইসলাম','Shafiqul Islam'), `<p class="note">${t('প্রযুক্তিপ্রেমী, নতুন উদ্ভাবনের খোঁজে।','Tech enthusiast, always exploring innovation.')}</p><canvas class="human" width="440" height="440" aria-hidden="true"></canvas>`);
  const cv = dlg.querySelector('.human'), g = cv.getContext('2d'), pts = body3d();
  const words = [t('কোড','Code'),'AI',t('নেটওয়ার্ক','Network'),t('ডিজাইন','Design'),t('গবেষণা','Research')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tick = time => {
    if (!dlg.open || !cv.isConnected) return;
    const turn = still ? .5 : time/1800, c = Math.cos(turn), n = Math.sin(turn);
    const style = getComputedStyle(root), blue = style.getPropertyValue('--blue'), mint = style.getPropertyValue('--mint');
    const scan = -170 + (time/9 % 340);
    g.clearRect(0,0,440,440);
    pts.forEach(([x,y,z]) => {
      const zz = z*c - x*n, f = 420/(420+zz), hot = Math.abs(y-scan) < 8;
      g.globalAlpha = hot ? 1 : Math.max(.2, .65 - zz/120); g.fillStyle = hot ? mint : blue;
      g.beginPath(); g.arc(220+(x*c+z*n)*f, 225+y*f, (hot?3:2)*f, 0, 7); g.fill();
    });
    g.globalAlpha = .35; g.strokeStyle = blue; g.beginPath(); g.ellipse(220,400,120,24,0,0,7); g.stroke();
    g.font = "600 17px 'Hind Siliguri', sans-serif"; g.textAlign = 'center';
    words.forEach((w,i) => {
      const a = turn*.8 + i*Math.PI*2/words.length, depth = Math.sin(a);
      g.globalAlpha = .65 + depth*.35; g.fillStyle = mint;
      g.fillText(w, 220+Math.cos(a)*165, 215+depth*34+(i-2)*30);
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

document.addEventListener('click', e => {
  const r = dlg.getBoundingClientRect();
  const outside = e.target === dlg && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
  if (outside || e.target.closest('dialog .x')) return dlg.close();
  if (e.target.closest('a')) return;
  const o = e.target.closest('[data-open]');
  if (o) (o.dataset.open === 'me' ? openMe : openClub)();
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset && e.target.dataset.open === 'me') { e.preventDefault(); openMe(); }
});
