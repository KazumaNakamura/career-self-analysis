/* =========================================
   善光会 適性診断テスト - logic
   ========================================= */
(() => {
  'use strict';

  // ----- Type definitions -----
  const TYPES = {
    H: {
      code: 'H',
      label: 'Type H｜ヒューマンケア型',
      icon: '🤝',
      color: '#e76f73',
      catch: '一人ひとりに、諦めない。',
      headline: 'あなたの「寄り添う力」が、誰かの「生きる喜び」になる',
      strengths: ['傾聴力', '感受性', '信頼関係構築', '丁寧さ', '人間らしさの尊重'],
      scene: '直接介護・生活リハビリ・認知症ケア・グループホーム',
      body: 'あなたは、目の前の人にとことん向き合う共感力の持ち主です。相手の気持ちや変化を敏感に感じ取り、「その人らしさ」を大切にしながら関わることができます。善光会が掲げる「諦めない介護」—お客様が自ら感じ、考え、行動し続けることをサポートするケア—を最も自然に体現できるタイプです。利用者様との日々の関わりのなかで、小さな変化を見逃さず、感動のある介護を実現していけます。フロース・バタフライヒル・フラクタルビレッジのような現場で、あなたの人間力は大きく輝くでしょう。',
      subShort: '人と深く関わり、信頼で支える「寄り添う力」が強み。'
    },
    I: {
      code: 'I',
      label: 'Type I｜イノベーター型',
      icon: '💡',
      color: '#4f8cc9',
      catch: '仕組みを変えて、ケアを変える。',
      headline: '「もっと良くできる」と思う気持ちが、業界を変える力になる',
      strengths: ['論理思考', '問題発見力', 'ツール活用', '改善志向', '効率化'],
      scene: '介護DX推進・業務改善・SMART/SCOP/CareTechなどのプロジェクト',
      body: 'あなたは、現状に満足せず「もっとうまくできるはずだ」を追い求める改善志向の持ち主です。問題の構造を整理し、新しいやり方を試すことにわくわく感を覚えるタイプです。善光会は「真の介護DX」として、効率化だけでなくケアの質向上と経営高度化を両立させるオペレーションモデルの進化に挑んでいます。AIやICTをケアの現場に組み込む最前線のプロジェクトでも、あなたの発想力と行動力は重要な推進力になります。介護の「当たり前」を変えていく場所で、あなたらしく活躍できます。',
      subShort: '現場の仕組みを設計し直す「改善・テクノロジー志向」が強み。'
    },
    T: {
      code: 'T',
      label: 'Type T｜チームビルダー型',
      icon: '🏅',
      color: '#6cae6c',
      catch: 'チームで動けば、不可能はない。',
      headline: 'あなたが「軸」になるとき、チームは最大限に動き出す',
      strengths: ['コミュニケーション力', '連携力', '場を整える力', '調整力', '育成'],
      scene: 'フロア・チームリード、他職種連携、新人育成、チームマネジメント',
      body: 'あなたは、周囲を巻き込みながら「チームとして動く」ことに長けた存在です。誰かが困っていれば手を止めてフォローし、場の雰囲気をつくることを自然にやってのけます。介護の現場は、看護・リハビリ・相談員・調理など多職種が連携する場所。信頼関係と調整力を持つあなたのような人材が、チームの底力を引き出します。善光会が大切にする「組織力の強化」に最も直接的に貢献できるタイプです。リーダーとして後輩を育て、組織をつくっていく道があなたを待っています。',
      subShort: '多職種をまとめ、チームの底力を引き出す「組織を動かす力」が強み。'
    },
    V: {
      code: 'V',
      label: 'Type V｜ビジョナリー型',
      icon: '🌏',
      color: '#c98ad1',
      catch: '介護から、社会を変える。',
      headline: 'あなたの「変えたい」という想いが、業界の未来をつくる',
      strengths: ['俯瞰的視点', '発信力', '社会課題への感度', '使命感', '持続可能性'],
      scene: '善光総合研究所との連携・広報・業界発信・外部連携',
      body: 'あなたは、目の前の仕事の先にある「社会全体への意味」を見つめられる大局観を持つタイプです。なぜこの仕事をするのか、どんな社会を実現したいのか——そうした問いを自分の中に持ち、行動の軸にしています。善光会は「持続可能な福祉を形づくるため、想いと行動を発信し、社会を共振させ変化させる」ことをビジョンに掲げており、日経新聞掲載・国際交流・業界研究など、その発信力は国内外から注目されています。あなたの「社会を変えたい」という視座を、組織全体の力に変えられる環境がここにあります。',
      subShort: '社会全体への意義から仕事を捉える「使命感・発信力」が強み。'
    }
  };

  // 同点時の優先順序
  const TYPE_PRIORITY = ['H', 'I', 'T', 'V'];

  // ----- Questions (推奨順: H-1, I-1, T-1, V-1, H-2, ...) -----
  const QUESTIONS = [
    { id: 'H-1', type: 'H', text: '友人や家族が落ち込んでいるとき、何も言わなくてもそばにいることが自然にできる。' },
    { id: 'I-1', type: 'I', text: '「もっとうまいやり方があるはずだ」と感じると、つい考え込んでしまう。' },
    { id: 'T-1', type: 'T', text: 'グループ活動やプロジェクトで、自然とまとめ役や調整役になることが多い。' },
    { id: 'V-1', type: 'V', text: '自分の仕事や活動が、社会や誰かの未来につながっていると感じたい。' },

    { id: 'H-2', type: 'H', text: '相手の表情や声のトーンから、気分の変化に気づくことがよくある。' },
    { id: 'I-2', type: 'I', text: '新しいアプリやツール、サービスを見つけると、試してみたくなる。' },
    { id: 'T-2', type: 'T', text: '自分が目立つことより、チームとして良い結果を出すことのほうが大切だ。' },
    { id: 'V-2', type: 'V', text: '社会問題・医療・福祉・環境などのニュースが気になって、つい読んでしまう。' },

    { id: 'H-3', type: 'H', text: '「ありがとう」と言ってもらえることが、自分のやる気や喜びに直結している。' },
    { id: 'I-3', type: 'I', text: '学校の課題やアルバイトで、やり方を工夫して効率を上げた経験がある。' },
    { id: 'T-3', type: 'T', text: '困っている人がいると、自分の手が止まっていても助けたくなる。' },
    { id: 'V-3', type: 'V', text: '自分の考えや意見を、文章・プレゼン・SNSなどで表現するのが好きだ。' },

    { id: 'H-4', type: 'H', text: '誰かのために動いたことが「役に立てた」と感じる瞬間が、一番の充実感だ。' },
    { id: 'I-4', type: 'I', text: '問題が起きたとき、「なぜ起きたのか」の原因をたどるのが好きだ。' },
    { id: 'T-4', type: 'T', text: '場の空気が悪くなったとき、場を和ませたり話し合いを前に進めるのが得意だ。' },
    { id: 'V-4', type: 'V', text: '「何のためにやっているのか」という意味や目的を、仕事の軸にしたい。' },

    { id: 'H-5', type: 'H', text: '人と深く関わることで、自分自身も成長できると感じる。' },
    { id: 'I-5', type: 'I', text: '「今のままでいい」より「変えてみたい」と思う気持ちが強い。' },
    { id: 'T-5', type: 'T', text: '職場や仲間との信頼関係を、仕事のパフォーマンスと同じくらい大切にしたい。' },
    { id: 'V-5', type: 'V', text: '将来は、仕事を通じて社会に何らかの影響を与えたいと思っている。' }
  ];

  const SCALE_LABELS = [
    'まったくあてはまらない',
    'あまりあてはまらない',
    'どちらともいえない',
    'ややあてはまる',
    'とてもよくあてはまる'
  ];

  const SCALE_TICK_LABELS = [
    'まったく<br>あてはまらない',
    'あまり<br>あてはまらない',
    'どちらとも<br>いえない',
    'やや<br>あてはまる',
    'とてもよく<br>あてはまる'
  ];

  // ----- State -----
  const state = {
    currentIndex: 0,
    answers: new Array(QUESTIONS.length).fill(null)
  };

  // ----- DOM helpers -----
  const $ = (sel) => document.querySelector(sel);

  const screens = {
    start: $('#screen-start'),
    intro: $('#screen-intro'),
    question: $('#screen-question'),
    loading: $('#screen-loading'),
    result: $('#screen-result')
  };

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove('is-active'));
    screens[name].classList.add('is-active');
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  // ----- Question rendering -----
  function renderQuestion() {
    const q = QUESTIONS[state.currentIndex];
    const total = QUESTIONS.length;
    const current = state.currentIndex + 1;

    $('#question-title').textContent = q.text;
    $('#q-current').textContent = String(current);
    $('#q-total').textContent = String(total);

    const fill = $('#progress-fill');
    fill.style.width = ((current - 1) / total * 100) + '%';

    const bar = document.querySelector('.progress-bar');
    bar.setAttribute('aria-valuenow', String(current - 1));

    // build slider
    const grid = $('#answer-grid');
    grid.innerHTML = '';
    const stored = state.answers[state.currentIndex];
    grid.classList.toggle('is-untouched', stored === null);

    const axis = document.createElement('div');
    axis.className = 'answer-axis';

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.id = 'answer-range';
    slider.min = '1';
    slider.max = '5';
    slider.step = '1';
    slider.value = String(stored !== null ? stored : 3);
    slider.setAttribute('aria-label', 'あてはまり度（1〜5）');
    slider.addEventListener('input', () => onSelectAnswer(Number(slider.value)));
    axis.appendChild(slider);

    const ticks = document.createElement('div');
    ticks.className = 'answer-ticks';
    for (let n = 1; n <= 5; n++) {
      const tick = document.createElement('button');
      tick.type = 'button';
      tick.className = 'tick' + (stored === n ? ' is-active' : '') + (n === 1 ? ' tick--edge-start' : n === 5 ? ' tick--edge-end' : '');
      tick.dataset.value = String(n);
      tick.style.setProperty('--pos', ((n - 1) / 4) * 100 + '%');
      tick.innerHTML =
        '<span class="tick-num">' + n + '</span>' +
        '<span class="tick-label">' + SCALE_TICK_LABELS[n - 1] + '</span>';
      tick.addEventListener('click', () => onSelectAnswer(n));
      ticks.appendChild(tick);
    }
    axis.appendChild(ticks);
    grid.appendChild(axis);

    const hint = document.createElement('p');
    hint.className = 'slider-hint';
    hint.textContent = 'スライダーを動かす、または数字をタップして回答';
    grid.appendChild(hint);

    const currentAnswer = document.createElement('p');
    currentAnswer.className = 'answer-current' + (stored === null ? ' is-empty' : '');
    currentAnswer.id = 'answer-current';
    currentAnswer.setAttribute('aria-live', 'polite');
    currentAnswer.textContent =
      stored === null ? '現在の回答：未回答' : '現在の回答：' + formatScaleValue(stored);
    grid.appendChild(currentAnswer);

    updateSliderFill(Number(slider.value));

    // navigation buttons
    $('#btn-prev').disabled = state.currentIndex === 0;
    $('#btn-next').disabled = state.answers[state.currentIndex] === null;
    $('#btn-next').textContent =
      state.currentIndex === QUESTIONS.length - 1 ? '結果を見る →' : '次の質問 →';
  }

  function formatScaleValue(value) {
    return value + '：' + SCALE_LABELS[value - 1];
  }

  function updateSliderFill(value) {
    const slider = document.getElementById('answer-range');
    if (!slider) return;
    const pct = ((value - 1) / 4) * 100;
    slider.style.setProperty('--fill', pct + '%');
  }

  function onSelectAnswer(value) {
    state.answers[state.currentIndex] = value;
    const slider = document.getElementById('answer-range');
    if (slider) {
      slider.value = String(value);
      $('#answer-grid').classList.remove('is-untouched');
      updateSliderFill(value);
      document.querySelectorAll('#answer-grid .tick').forEach((t) => {
        t.classList.toggle('is-active', Number(t.dataset.value) === value);
      });
    }
    const currentAnswer = document.getElementById('answer-current');
    if (currentAnswer) {
      currentAnswer.classList.remove('is-empty');
      currentAnswer.textContent = '現在の回答：' + formatScaleValue(value);
    }
    $('#btn-next').disabled = false;
  }

  function goPrev() {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  }

  function goNext() {
    if (state.answers[state.currentIndex] === null) return;
    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      goToResult();
    }
  }

  // ----- Scoring -----
  function calculateScores() {
    const scores = { H: 0, I: 0, T: 0, V: 0 };
    QUESTIONS.forEach((q, idx) => {
      const v = state.answers[idx] || 0;
      scores[q.type] += v;
    });
    return scores;
  }

  function rankTypes(scores) {
    // 高い順、同点はTYPE_PRIORITYで並べる
    return [...TYPE_PRIORITY]
      .sort((a, b) => {
        if (scores[b] !== scores[a]) return scores[b] - scores[a];
        return TYPE_PRIORITY.indexOf(a) - TYPE_PRIORITY.indexOf(b);
      });
  }

  function confidenceMessage(diff) {
    if (diff >= 8) return 'あなたの傾向はとてもはっきりしています';
    if (diff >= 5) return '比較的はっきりした傾向があります';
    if (diff >= 3) return '複数の要素をあわせ持つタイプです（サブタイプも確認してみてください）';
    return 'バランス型。複数の状況で柔軟に対応できます';
  }

  // ----- Result rendering -----
  function goToResult() {
    showScreen('loading');
    // 集計演出（少し待つ）
    setTimeout(() => {
      renderResult();
      showScreen('result');
    }, 900);
  }

  function renderResult() {
    const scores = calculateScores();
    const ranking = rankTypes(scores);
    const main = TYPES[ranking[0]];
    const sub = TYPES[ranking[1]];
    const diff = scores[ranking[0]] - scores[ranking[1]];

    // hero
    $('#result-icon').textContent = main.icon;
    $('#result-title').textContent = main.label;
    $('#result-catch').textContent = '「' + main.catch + '」';
    $('#result-headline').textContent = main.headline;
    $('#result-confidence').textContent = confidenceMessage(diff);

    // body
    $('#result-body').textContent = main.body;

    // strengths
    const tagWrap = $('#result-strengths');
    tagWrap.innerHTML = '';
    main.strengths.forEach((s) => {
      const t = document.createElement('span');
      t.className = 'tag';
      t.textContent = '#' + s;
      tagWrap.appendChild(t);
    });

    // scene
    $('#result-scene').textContent = main.scene;

    // sub
    $('#result-sub').textContent =
      'サブタイプ：' + sub.label + '\n' + sub.subShort;

    // legend
    const legend = $('#score-legend');
    legend.innerHTML = '';
    TYPE_PRIORITY.forEach((code) => {
      const t = TYPES[code];
      const li = document.createElement('li');
      li.innerHTML =
        '<span class="legend-swatch" style="background:' + t.color + '"></span>' +
        '<span class="legend-label">' + t.label + '</span>' +
        '<span class="legend-score">' + scores[code] + ' / 25</span>';
      legend.appendChild(li);
    });

    // chart
    drawRadarChart(scores);
  }

  // ----- Radar chart -----
  function drawRadarChart(scores) {
    const canvas = document.getElementById('radar-chart');
    if (!canvas || !canvas.getContext) return;

    const dpr = window.devicePixelRatio || 1;
    const cssSize = 420;
    canvas.width = cssSize * dpr;
    canvas.height = cssSize * dpr;
    canvas.style.width = cssSize + 'px';
    canvas.style.height = cssSize + 'px';

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssSize, cssSize);

    const cx = cssSize / 2;
    const cy = cssSize / 2;
    const radius = cssSize * 0.36;
    const labels = ['ヒューマンケア', 'イノベーター', 'チームビルダー', 'ビジョナリー'];
    const codes = ['H', 'I', 'T', 'V'];
    const angles = codes.map((_, i) => -Math.PI * 3 / 4 + (Math.PI * 2 * i) / codes.length);

    // grid (rings)
    ctx.lineWidth = 1;
    for (let level = 1; level <= 5; level++) {
      const r = (radius * level) / 5;
      ctx.beginPath();
      angles.forEach((a, idx) => {
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.strokeStyle = level === 5 ? '#c8bca9' : '#e6ddd1';
      ctx.stroke();
    }

    // axes
    ctx.strokeStyle = '#dccfbb';
    angles.forEach((a) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
      ctx.stroke();
    });

    // data polygon (scores: 5–25 → ratio: (s-5)/20 ... but better to use s/25 for cleaner viz)
    ctx.beginPath();
    codes.forEach((code, idx) => {
      const ratio = Math.max(0, Math.min(1, scores[code] / 25));
      const r = radius * ratio;
      const a = angles[idx];
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(45, 106, 122, 0.22)';
    ctx.fill();
    ctx.strokeStyle = '#2d6a7a';
    ctx.lineWidth = 2;
    ctx.stroke();

    // dots colored per type
    codes.forEach((code, idx) => {
      const ratio = Math.max(0, Math.min(1, scores[code] / 25));
      const r = radius * ratio;
      const a = angles[idx];
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = TYPES[code].color;
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // labels
    ctx.font = 'bold 13px ' + getComputedStyle(document.body).fontFamily;
    ctx.fillStyle = '#2a3540';
    ctx.textBaseline = 'middle';
    angles.forEach((a, idx) => {
      const lr = radius + 14;
      const x = cx + Math.cos(a) * lr;
      const y = cy + Math.sin(a) * lr;
      const cos = Math.cos(a);
      ctx.textAlign = cos > 0.1 ? 'left' : cos < -0.1 ? 'right' : 'center';
      ctx.fillText(labels[idx], x, y);
    });
  }

  // ----- Share -----
  async function shareResult() {
    const scores = calculateScores();
    const main = TYPES[rankTypes(scores)[0]];
    const text = '善光会 適性診断テストの結果：' + main.label + '（' + main.catch + '）';
    const url = location.href.split('#')[0];

    if (navigator.share) {
      try {
        await navigator.share({ title: '善光会 適性診断テスト', text, url });
        return;
      } catch (_e) {
        // fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(text + ' ' + url);
      const fb = $('#share-feedback');
      fb.textContent = '結果テキストとURLをコピーしました';
      fb.hidden = false;
      setTimeout(() => { fb.hidden = true; }, 2400);
    } catch (_e) {
      const fb = $('#share-feedback');
      fb.textContent = 'お使いの環境ではシェアに対応していません';
      fb.hidden = false;
    }
  }

  // ----- Restart -----
  function restart() {
    state.currentIndex = 0;
    state.answers = new Array(QUESTIONS.length).fill(null);
    showScreen('start');
  }

  // ----- Init -----
  function init() {
    $('#btn-start').addEventListener('click', () => showScreen('intro'));
    $('#btn-back-to-start').addEventListener('click', () => showScreen('start'));
    $('#btn-begin').addEventListener('click', () => {
      state.currentIndex = 0;
      renderQuestion();
      showScreen('question');
    });
    $('#btn-prev').addEventListener('click', goPrev);
    $('#btn-next').addEventListener('click', goNext);
    $('#btn-share').addEventListener('click', shareResult);
    $('#btn-restart').addEventListener('click', restart);

    // Keyboard support: 1〜5 で回答
    document.addEventListener('keydown', (e) => {
      if (!screens.question.classList.contains('is-active')) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 5) {
        e.preventDefault();
        onSelectAnswer(n);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    });
  }

  // run
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
