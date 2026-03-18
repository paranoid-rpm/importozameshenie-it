// Обновлённый main.js с проверками на наличие элементов и дополнительным поиском по каталогу ПО

// LOADER
(function () {
  const fill = document.getElementById('loaderFill');
  const pct = document.getElementById('loaderPercent');
  const msg = document.getElementById('loaderMsg');
  const loader = document.getElementById('loader');

  if (!loader || !fill || !pct || !msg) return;

  const loaderMsgs = [
    'Инициализация интерфейса...',
    'Загрузка учебных материалов...',
    'Подготовка разделов сайта...',
    'Проверка целостности данных...',
    'Финализация отображения...'
  ];

  let loaderPct = 0;
  const interval = setInterval(() => {
    loaderPct += Math.random() * 15 + 5;
    if (loaderPct > 100) loaderPct = 100;
    fill.style.width = loaderPct + '%';
    pct.textContent = Math.floor(loaderPct) + '%';
    const msgIdx = Math.floor((loaderPct / 100) * loaderMsgs.length);
    msg.textContent = loaderMsgs[Math.min(msgIdx, loaderMsgs.length - 1)];
    if (loaderPct >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.style.transition = 'opacity 0.5s';
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
      }, 300);
    }
  }, 120);
})();

// Плавная прокрутка только для внутренних якорей
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

// Переключение деталей по направлениям
function toggleDetails(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('hidden');
}

// Вкладки каталога ПО
function switchTab(name) {
  const panels = document.querySelectorAll('.sw-panel');
  const tabs = document.querySelectorAll('.sw-tab');
  if (!panels.length || !tabs.length) return;

  panels.forEach(p => {
    p.classList.remove('active');
    p.style.display = 'none';
  });
  tabs.forEach(t => t.classList.remove('active'));

  const panel = document.getElementById('tab-' + name);
  if (panel) {
    panel.classList.add('active');
    panel.style.display = 'block';
  }
  tabs.forEach(t => {
    if (t.dataset.tab === name) t.classList.add('active');
  });
}

(function initTabs() {
  const panels = document.querySelectorAll('.sw-panel');
  if (!panels.length) return;
  panels.forEach((p, i) => {
    p.style.display = i === 0 ? 'block' : 'none';
  });
})();

// Анимация счётчиков статистики
(function () {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseInt(el.dataset.target, 10);
        if (!target) return;
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 60));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current.toLocaleString('ru');
        }, 30);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

// Квиз по материалу (только на странице с элементами квиза)
(function () {
  const questionEl = document.getElementById('quiz-question');
  const optionsEl = document.getElementById('quiz-options');
  const feedbackEl = document.getElementById('quiz-feedback');
  const progressText = document.getElementById('quiz-progress-text');
  const progressBar = document.getElementById('quiz-progress-bar');
  const nextBtn = document.getElementById('quiz-next');
  const quizArea = document.getElementById('quiz-area');
  const quizResult = document.getElementById('quiz-result');

  if (!questionEl || !optionsEl || !feedbackEl || !progressText || !progressBar || !nextBtn || !quizArea || !quizResult) {
    return;
  }

  const quizData = [
    {
      q: 'Какова основная цель политики импортозамещения в сфере IT?',
      opts: [
        'Сокращение количества специалистов в отрасли',
        'Снижение зависимости от зарубежных технологий и повышение технологического суверенитета',
        'Полный отказ от использования информационных технологий',
        'Исключительно снижение бюджетных расходов'
      ],
      correct: 1,
      explanation: 'Импортозамещение направлено на снижение зависимости от зарубежных технологий и обеспечение технологического суверенитета.'
    },
    {
      q: 'Какую роль играет реестр отечественного программного обеспечения?',
      opts: [
        'Список пользователей государственных сервисов',
        'Базу данных зарубежных поставщиков',
        'Официальный перечень российских программных продуктов, рекомендованных к использованию',
        'Перечень устаревших программных решений'
      ],
      correct: 2,
      explanation: 'Реестр отечественного ПО фиксирует российские программные продукты, которым государство предоставляет приоритет при закупках.'
    }
  ];

  let quizCurrent = 0;
  let quizScore = 0;
  let quizAnswered = false;

  function renderQuestion() {
    const d = quizData[quizCurrent];
    questionEl.textContent = d.q;
    progressText.textContent = `Вопрос ${quizCurrent + 1} из ${quizData.length}`;
    progressBar.style.width = ((quizCurrent + 1) / quizData.length * 100) + '%';

    optionsEl.innerHTML = '';
    d.opts.forEach((o, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.textContent = `${String.fromCharCode(65 + i)}) ${o}`;
      btn.onclick = () => answerQuestion(i, btn);
      optionsEl.appendChild(btn);
    });

    feedbackEl.className = 'quiz-feedback hidden';
    feedbackEl.textContent = '';
    nextBtn.classList.add('hidden');
    quizAnswered = false;
  }

  function answerQuestion(idx, btn) {
    if (quizAnswered) return;
    quizAnswered = true;
    const d = quizData[quizCurrent];
    const opts = document.querySelectorAll('.quiz-opt');
    opts.forEach(b => b.disabled = true);

    if (idx === d.correct) {
      quizScore++;
      btn.classList.add('correct');
      feedbackEl.textContent = 'Ответ верный. ' + d.explanation;
      feedbackEl.className = 'quiz-feedback correct-fb';
    } else {
      btn.classList.add('wrong');
      opts[d.correct].classList.add('correct');
      feedbackEl.textContent = 'Ответ неверный. ' + d.explanation;
      feedbackEl.className = 'quiz-feedback wrong-fb';
    }
    nextBtn.classList.remove('hidden');
  }

  window.nextQuestion = function () {
    quizCurrent++;
    if (quizCurrent >= quizData.length) {
      showResult();
    } else {
      renderQuestion();
    }
  };

  function showResult() {
    quizArea.classList.add('hidden');
    quizResult.classList.remove('hidden');
    const pct = Math.round(quizScore / quizData.length * 100);
    document.getElementById('result-score').textContent = `${quizScore} из ${quizData.length} (${pct}%)`;
    let msg;
    if (pct >= 80) msg = 'Материал усвоен на высоком уровне.';
    else if (pct >= 50) msg = 'Результат удовлетворительный, рекомендуется повторить теоретический раздел.';
    else msg = 'Рекомендуется внимательно перечитать теоретические материалы и пройти квиз ещё раз.';
    document.getElementById('result-msg').textContent = msg;
  }

  window.restartQuiz = function () {
    quizCurrent = 0;
    quizScore = 0;
    quizResult.classList.add('hidden');
    quizArea.classList.remove('hidden');
    renderQuestion();
  };

  renderQuestion();
})();

// Анимация появления карточек и элементов
(function () {
  const animated = document.querySelectorAll('.pixel-card, .tl-card, .bar-item');
  if (!animated.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  animated.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
})();

// Подсветка активного пункта меню по URL
(function () {
  const navLinks = document.querySelectorAll('.main-nav a[href]');
  if (!navLinks.length) return;
  const current = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a => {
    if (a.getAttribute('href') === current) {
      a.style.color = 'var(--accent)';
    }
  });
})();

// Поиск по каталогу ПО
(function () {
  const searchInput = document.getElementById('sw-search');
  if (!searchInput) return;
  const items = document.querySelectorAll('.sw-item');
  if (!items.length) return;

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    items.forEach(it => {
      const text = (it.dataset.text || it.textContent || '').toLowerCase();
      it.style.display = text.includes(q) ? '' : 'none';
    });
  });
})();

// Небольшой интерактив для FAQ в теоретическом разделе
(function () {
  const faqBtn = document.querySelector('[data-faq="1"]');
  const faqAns = document.getElementById('faq-a1');
  if (!faqBtn || !faqAns) return;
  faqBtn.addEventListener('click', () => {
    faqAns.classList.toggle('hidden');
  });
})();
