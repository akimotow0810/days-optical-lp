(() => {
  'use strict';

  /* ---------- header shadow & SP fixed CTA ---------- */
  const header = document.getElementById('header');
  const fixcta = document.getElementById('fixcta');
  const shop = document.getElementById('shop');
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    const shopTop = shop.getBoundingClientRect().top;
    fixcta.classList.toggle('is-show', y > 600 && shopTop > window.innerHeight * 0.6);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- hamburger ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const gnav = document.getElementById('gnav');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    gnav.classList.toggle('is-open', open);
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  gnav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- reveal on scroll ---------- */
  const targets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- frame check quiz ---------- */
  const RESULTS = {
    n: { script: 'Natural', name: 'ラウンド／ボストン', img: 'images/s1-woman.jpg', link: '#scene01',
         desc: '丸みのあるフレームで、やわらかく親しみやすい印象に。べっ甲柄やブラウン系なら肌なじみもよく、はじめてのメガネにもおすすめです。' },
    s: { script: 'Smart', name: 'スクエア／ハーフリム', img: 'images/s2-man.jpg', link: '#scene02',
         desc: 'すっきりした直線ラインで、知的できちんとした印象に。細めのメタルやハーフリムなら仕事にもプライベートにも使えます。' },
    c: { script: 'Classic', name: 'ウェリントン／クリア', img: 'images/s3-woman.jpg', link: '#scene03',
         desc: '華奢なゴールドや透明感のあるクリアフレームで、品よく顔まわりを明るく。きれいめコーデをさりげなく格上げします。' },
    m: { script: 'Mode', name: '太セル／スクエア', img: 'images/s4-man.jpg', link: '#scene04',
         desc: '存在感のある太めフレームを主役に。シンプルな服に合わせるだけで、ぐっとおしゃれ上級者の雰囲気になります。' },
  };
  const quiz = document.getElementById('quiz');
  const steps = [...quiz.querySelectorAll('.quiz__step')];
  const bar = document.getElementById('quizBar');
  const result = document.getElementById('quizResult');
  let answers = [];

  const showStep = (i) => {
    steps.forEach((s, idx) => s.classList.toggle('is-active', idx === i));
    bar.style.width = `${(i / steps.length) * 100}%`;
  };
  const decide = () => {
    const count = answers.reduce((acc, v) => ({ ...acc, [v]: (acc[v] || 0) + 1 }), {});
    const max = Math.max(...Object.values(count));
    // 同数の場合は最初の回答（使うシーン）を優先
    return answers.find((v) => count[v] === max);
  };
  const showResult = () => {
    const r = RESULTS[decide()];
    steps.forEach((s) => s.classList.remove('is-active'));
    bar.style.width = '100%';
    document.getElementById('resScript').textContent = r.script;
    document.getElementById('resName').textContent = r.name;
    document.getElementById('resDesc').textContent = r.desc;
    const img = document.getElementById('resImg');
    img.src = r.img;
    img.alt = `${r.script}スタイルのメガネをかけたモデル`;
    document.getElementById('resLink').setAttribute('href', r.link);
    result.hidden = false;
  };
  steps.forEach((step, i) => {
    step.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        answers[i] = btn.dataset.v;
        if (i < steps.length - 1) showStep(i + 1);
        else showResult();
      });
    });
  });
  document.getElementById('quizRetry').addEventListener('click', () => {
    answers = [];
    result.hidden = true;
    showStep(0);
  });
  showStep(0);
})();
