// ============================================================
// LOADER
// ============================================================
const loaderMsgs = [
  'Инициализация модуля импортозамещения...',
  'Загрузка данных Реестра Минцифры...',
  'Подключение к базе данных Postgres Pro...',
  'Компиляция статистических данных...',
  'Загрузка интерфейса Astra Linux...',
  'Анализ угроз информационной безопасности...',
  'Проверка сертификатов ФСТЭК...',
  'Система готова!'
];

let loaderPct = 0;
const fill = document.getElementById('loaderFill');
const pct = document.getElementById('loaderPercent');
const msg = document.getElementById('loaderMsg');

const loaderInterval = setInterval(() => {
  loaderPct += Math.random() * 15 + 5;
  if (loaderPct > 100) loaderPct = 100;
  fill.style.width = loaderPct + '%';
  pct.textContent = Math.floor(loaderPct) + '%';
  const msgIdx = Math.floor((loaderPct / 100) * loaderMsgs.length);
  msg.textContent = loaderMsgs[Math.min(msgIdx, loaderMsgs.length - 1)];
  if (loaderPct >= 100) {
    clearInterval(loaderInterval);
    setTimeout(() => {
      document.getElementById('loader').style.transition = 'opacity 0.5s';
      document.getElementById('loader').style.opacity = '0';
      setTimeout(() => document.getElementById('loader').style.display = 'none', 500);
    }, 400);
  }
}, 120);

// ============================================================
// SMOOTH SCROLL FOR NAV
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ============================================================
// TOGGLE DETAILS
// ============================================================
function toggleDetails(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('hidden');
}

// ============================================================
// SOFTWARE TABS
// ============================================================
function switchTab(name) {
  document.querySelectorAll('.sw-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.sw-panel').forEach(p => {
    p.classList.remove('active');
    p.style.display = 'none';
  });
  const panel = document.getElementById('tab-' + name);
  if (panel) { panel.classList.add('active'); panel.style.display = 'block'; }
  const tabs = document.querySelectorAll('.sw-tab');
  const map = { os:0, office:1, db:2, cloud:3, security:4, comm:5 };
  if (map[name] !== undefined && tabs[map[name]]) tabs[map[name]].classList.add('active');
}
// init
document.querySelectorAll('.sw-panel').forEach((p, i) => {
  if (i !== 0) p.style.display = 'none';
  else { p.style.display = 'block'; }
});

// ============================================================
// COUNTER ANIMATION
// ============================================================
const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = parseInt(el.dataset.target);
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current.toLocaleString('ru');
      }, 30);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ============================================================
// QUIZ
// ============================================================
const quizData = [
  {
    q: 'Какой закон обязывает отдавать приоритет российскому ПО при госзакупках?',
    opts: ['ФЗ №149', 'ФЗ №188', 'ФЗ №250', 'ФЗ №325'],
    correct: 1,
    explanation: 'ФЗ №188 (2015) — закон, установивший обязательный приоритет отечественного ПО при государственных закупках.'
  },
  {
    q: 'Какой российский процессор использует архитектуру VLIW?',
    opts: ['Байкал', 'Эльбрус', 'МИП-24', 'МИП-32'],
    correct: 1,
    explanation: 'Эльбрус — российский процессор с оригинальной архитектурой VLIW (длинное командное слово), разработан МЦСТ.'
  },
  {
    q: 'Что такое реестр Минцифры?',
    opts: [
      'Список запрещённых продуктов',
      'Официальный реестр отечественного ПО',
      'База данных вирусов',
      'Реестр государственных закупок'
    ],
    correct: 1,
    explanation: 'Реестр Минцифры — официальная база данных российского ПО и баз данных, ведётся Минцифрой России.'
  },
  {
    q: 'Какая отечественная ОС сертифицирована ФСБ и ФСТЭК для военных систем?',
    opts: ['ALT Linux', 'Rosa Linux', 'Astra Linux Special Edition', 'РЕД ОС'],
    correct: 2,
    explanation: 'Astra Linux Special Edition — единственная российская ОС с сертификацией обоих ведомств.'
  },
  {
    q: 'Указ №250 (2022) устанавливает запрет на иностранное ПО на КИИ с:',
    opts: ['2023 года', '2024 года', '2025 года', '2030 года'],
    correct: 2,
    explanation: 'Указ Президента №250 запрещает использование иностранного ПО на КИИ с 1 января 2025 года.'
  },
  {
    q: 'Какая отечественная CУБД базируется на PostgreSQL?',
    opts: ['ЛИНТЕР', 'Tantor', 'Postgres Pro', 'Ред База Данных'],
    correct: 2,
    explanation: 'Postgres Pro — российская коммерческая СУБД от Postgres Professional, основанная на PostgreSQL.'
  },
  {
    q: 'Какой целевой показатель доли отечественного ПО в госсекторе установлен на 2030 год?',
    opts: ['50%', '70%', '80%', '90%'],
    correct: 3,
    explanation: 'Согласно государственным программам, доля отечественного ПО в госорганах должна составить не менее 90% к 2030 году.'
  },
  {
    q: 'Какой российский офисный пакет заменяет Microsoft Office 365 в госсекторе?',
    opts: ['Р7-Офис', 'МойОфис', 'LibreOffice', '1С:Документооборот'],
    correct: 1,
    explanation: 'МойОфис — основной заменитель Microsoft Office для государственного сектора России.'
  }
];

let quizCurrent = 0;
let quizScore = 0;
let quizAnswered = false;

function loadQuestion() {
  const d = quizData[quizCurrent];
  document.getElementById('quiz-question').textContent = d.q;
  document.getElementById('quiz-progress-text').textContent =
    `Вопрос ${quizCurrent + 1} из ${quizData.length}`;
  document.getElementById('quiz-progress-bar').style.width =
    ((quizCurrent + 1) / quizData.length * 100) + '%';

  const opts = document.getElementById('quiz-options');
  opts.innerHTML = '';
  d.opts.forEach((o, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = `${String.fromCharCode(65 + i)}) ${o}`;
    btn.onclick = () => answerQuestion(i, btn);
    opts.appendChild(btn);
  });

  document.getElementById('quiz-feedback').className = 'quiz-feedback hidden';
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('quiz-next').classList.add('hidden');
  quizAnswered = false;
}

function answerQuestion(idx, btn) {
  if (quizAnswered) return;
  quizAnswered = true;
  const d = quizData[quizCurrent];
  const opts = document.querySelectorAll('.quiz-opt');
  opts.forEach(b => b.disabled = true);

  const fb = document.getElementById('quiz-feedback');
  if (idx === d.correct) {
    quizScore++;
    btn.classList.add('correct');
    fb.textContent = '✓ ПРАВИЛЬНО! ' + d.explanation;
    fb.className = 'quiz-feedback correct-fb';
  } else {
    btn.classList.add('wrong');
    opts[d.correct].classList.add('correct');
    fb.textContent = '✗ НЕВЕРНО. ' + d.explanation;
    fb.className = 'quiz-feedback wrong-fb';
  }
  document.getElementById('quiz-next').classList.remove('hidden');
}

function nextQuestion() {
  quizCurrent++;
  if (quizCurrent >= quizData.length) {
    showResult();
  } else {
    loadQuestion();
  }
}

function showResult() {
  document.getElementById('quiz-area').classList.add('hidden');
  document.getElementById('quiz-result').classList.remove('hidden');
  const pct = Math.round(quizScore / quizData.length * 100);
  document.getElementById('result-score').textContent = `${quizScore} / ${quizData.length} (${pct}%)`;
  let msg = '';
  if (pct >= 88) msg = 'Отлично! Вы хорошо разбираетесь в IT-импортозамещении!';
  else if (pct >= 62) msg = 'Хорошо! Но есть что повторить.';
  else msg = 'Нужно повторить материал 😅';
  document.getElementById('result-msg').textContent = msg;
}

function restartQuiz() {
  quizCurrent = 0;
  quizScore = 0;
  document.getElementById('quiz-result').classList.add('hidden');
  document.getElementById('quiz-area').classList.remove('hidden');
  loadQuestion();
}

document.addEventListener('DOMContentLoaded', loadQuestion);

// ============================================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.pixel-card, .tl-card, .bar-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ============================================================
// ACTIVE NAV HIGHLIGHT
// ============================================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.main-nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--accent)' : '';
  });
});
