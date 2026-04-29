/* =========================================
   善光会適性診断テスト - logic
   ========================================= */
(() => {
  'use strict';

  const SCALE_LABELS = [
    'かなりちがう',
    '少しちがう',
    'どちらともいえない',
    '少し近い',
    'かなり近い'
  ];

  const SCALE_TICK_LABELS = [
    'かなり<br>ちがう',
    '少し<br>ちがう',
    'どちらとも<br>いえない',
    '少し<br>近い',
    'かなり<br>近い'
  ];

  const STAGE_ORDER = ['strength', 'motivation'];
  const TRAIT_ORDER = {
    strength: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
    motivation: ['I', 'J', 'K', 'L', 'M', 'N', 'O', 'P']
  };
  const TYPE_ORDER = ['H', 'I', 'T', 'V'];
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const RING_LEVELS = [2, 4, 6, 8, 10];
  const TRAIT_CHART_COLORS = {
    A: '#d7848d',
    B: '#df936f',
    C: '#d8a45a',
    D: '#b9a24f',
    E: '#84a870',
    F: '#62a8a8',
    G: '#6c95c9',
    H: '#8b8fd1',
    I: '#5d8ec1',
    J: '#6b98b9',
    K: '#52a79e',
    L: '#79a46f',
    M: '#b69b4d',
    N: '#d39a5e',
    O: '#cf867d',
    P: '#a189c9'
  };
  const STAGE_CHART_STYLES = {
    strength: {
      stroke: '#5b82b1',
      fill: 'rgba(91, 130, 177, 0.18)'
    },
    motivation: {
      stroke: '#d07b81',
      fill: 'rgba(208, 123, 129, 0.16)'
    }
  };

  const STAGES = {
    strength: {
      key: 'strength',
      step: '第1段階',
      title: '強み・行動特性',
      introLead: 'まずは、普段どんな動き方をしやすいかを見ていきます。理想の自分ではなく、最近の自分に近いほうを選んでください。',
      points: ['人への関わり方', 'チームでの動き方', '進め方のクセ', '丁寧さや安定感'],
      questionContext: '授業・バイト・サークル・日常を思い浮かべてください',
      questionTip: '理想の自分ではなく、最近の自分に近いほうを選んでください。'
    },
    motivation: {
      key: 'motivation',
      step: '第2段階',
      title: 'やりがい・動機づけ',
      introLead: '次に、何があるとやる気が高まりやすいかを見ていきます。授業・バイト・サークルで気持ちが動いた場面を思い浮かべてください。',
      points: ['意味や納得感', '成長実感', '興味の持てる対象', '責任感や競争・報酬', '安定や裁量'],
      questionContext: '授業・バイト・サークルで気持ちが動いた場面を思い浮かべてください',
      questionTip: '気持ちが動いた場面に近いほうを、深く考えすぎず選んでください。'
    }
  };

  const TRAITS = {
    A: {
      code: 'A',
      stage: 'strength',
      name: '共感支援',
      description: '相手の気持ちや状況を受け取り、安心してもらえる関わり方をしやすい傾向。',
      resultPhrase: '相手が話しやすい空気をつくり、関わり方を調整できる',
      supportPhrase: '人とのやり取りがあること',
      fitTags: ['人とのやり取りがある', '相手に合わせた関わり方ができる', '安心感をつくる役割がある'],
      loadTags: ['人とほとんど関わらない', '相手の反応を気にせず早さだけを求められる', '気持ちより結論だけが重視される']
    },
    B: {
      code: 'B',
      stage: 'strength',
      name: '観察配慮',
      description: '小さな変化や場の空気を捉え、対応を調整しやすい傾向。',
      resultPhrase: '人や場の変化に気づき、対応を変えられる',
      supportPhrase: '周囲の変化に気づける余地があること',
      fitTags: ['人とのやり取りがある', '場の変化に気づける余地がある', 'チームで支え合える'],
      loadTags: ['周囲の変化に気づく余地がないほど慌ただしい', '場の様子を見ずに進めることが多い', '一方的なやり取りが続く']
    },
    C: {
      code: 'C',
      stage: 'strength',
      name: '協働調整',
      description: '周囲と役割を合わせながら、全体が回る状態をつくりやすい傾向。',
      resultPhrase: '周囲と役割を合わせ、全体の流れを整えられる',
      supportPhrase: 'チームで支え合えること',
      fitTags: ['チームで支え合える', '役割や期待がある程度はっきりしている', '周囲と相談しながら進められる'],
      loadTags: ['チーム連携がほぼなく、個人戦が強い', '相談せずに各自で進めることが多い', '役割の重なりや衝突が多い']
    },
    D: {
      code: 'D',
      stage: 'strength',
      name: '主体推進',
      description: '必要なことを自分から見つけ、先に動きやすい傾向。',
      resultPhrase: '必要なことを自分から見つけ、先に動ける',
      supportPhrase: '自分から動ける余地があること',
      fitTags: ['自分から動ける余地がある', '役割や期待がある程度はっきりしている', '立ち上げや初動が必要な場面がある'],
      loadTags: ['自分から動ける余地が少ない', '待ち時間や指示待ちが多い', '必要以上に細かく管理される']
    },
    E: {
      code: 'E',
      stage: 'strength',
      name: '改善工夫',
      description: 'より良いやり方を考え、進め方を工夫しやすい傾向。',
      resultPhrase: '進め方を工夫して、少しずつ良くできる',
      supportPhrase: '工夫や改善の余地があること',
      fitTags: ['工夫や改善の余地がある', 'やり方を見直せる', '少しずつ良くしていける'],
      loadTags: ['やり方を変えられず単調作業だけが続く', '工夫が歓迎されにくい', '改善しても反映されにくい']
    },
    F: {
      code: 'F',
      stage: 'strength',
      name: '分析探究',
      description: '原因や構造を整理し、理解しながら進めやすい傾向。',
      resultPhrase: '流れや原因を整理しながら考えられる',
      supportPhrase: '全体像や理由を整理できること',
      fitTags: ['全体像や理由を整理できる', '考えてから進められる', '学びや振り返りがある'],
      loadTags: ['理由よりスピードだけを求められる', '振り返りや整理の時間がない', '全体像が見えないまま進む']
    },
    G: {
      code: 'G',
      stage: 'strength',
      name: '正確実行',
      description: '抜け漏れやミスを減らし、丁寧にやり切りやすい傾向。',
      resultPhrase: '抜け漏れを防ぎ、丁寧にやり切れる',
      supportPhrase: '正確さが大事にされること',
      fitTags: ['正確さが大事にされる', '確認する時間がある', '手順や基準がある程度はっきりしている'],
      loadTags: ['確認の余裕がなくミスが起きやすい', 'ルールが曖昧なまま進む', '雑なスピードだけが求められる']
    },
    H: {
      code: 'H',
      stage: 'strength',
      name: '継続安定',
      description: '派手さよりも、必要なことを安定して続けやすい傾向。',
      resultPhrase: 'やるべきことを安定して積み上げられる',
      supportPhrase: '安定したペースで取り組めること',
      fitTags: ['コツコツ積み上げられる', '見通しを持って進められる', '安定したペースで取り組める'],
      loadTags: ['変化が激しすぎてペースが保てない', '短期間で次々やり方が変わる', '落ち着いて積み上げる時間がない']
    },
    I: {
      code: 'I',
      stage: 'motivation',
      name: '意義志向',
      description: '仕事の意味や、誰の役に立つかが見えると意欲が高まりやすい傾向。',
      resultPhrase: '仕事の意味や役立ち感が見えること',
      supportPhrase: '仕事の意味が見えやすいこと',
      fitTags: ['仕事の意味が見えやすい', '誰の役に立つかが感じられる', '目的が共有されている'],
      loadTags: ['意味づけが見えない単調作業だけが続く', '誰の役に立つかが見えにくい', '目的が共有されないまま進む']
    },
    J: {
      code: 'J',
      stage: 'motivation',
      name: '成長挑戦',
      description: '少し難しいことや新しい役割に取り組むことで、やる気が出やすい傾向。',
      resultPhrase: '成長できる実感があること',
      supportPhrase: '成長実感を得やすいこと',
      fitTags: ['少し背伸びできる挑戦がある', '成長実感を得やすい', '新しい役割に挑戦できる'],
      loadTags: ['成長の手応えがない', '挑戦や学びの余地が少ない', '同じことだけが続きやすい']
    },
    K: {
      code: 'K',
      stage: 'motivation',
      name: '興味関心',
      description: '気になるテーマや対象があると、自発的に深掘りしやすい傾向。',
      resultPhrase: '興味を持てるテーマに触れられること',
      supportPhrase: '興味の持てるテーマに触れられること',
      fitTags: ['興味の持てるテーマに触れられる', '学ぶ余白がある', '面白いと思える対象がある'],
      loadTags: ['興味を持てる対象がまったく見つからない', '知りたいことを深めにくい', '面白さを感じにくい作業ばかりが続く']
    },
    L: {
      code: 'L',
      stage: 'motivation',
      name: '責任感',
      description: '任されたことを果たしたい、自分の役割をきちんと持ちたいと感じやすい傾向。',
      resultPhrase: '自分の役割や責任がはっきりしていること',
      supportPhrase: '任された範囲が明確なこと',
      fitTags: ['役割や期待がある程度はっきりしている', '任された範囲が明確', '責任を持ってやり切れる'],
      loadTags: ['役割が曖昧なまま責任だけ重い', '任された範囲がわかりにくい', '期待だけ高く基準が見えにくい']
    },
    M: {
      code: 'M',
      stage: 'motivation',
      name: '競争志向',
      description: '目標、比較、記録更新などがあると力が出やすい傾向。',
      resultPhrase: '目標や比較で前進を実感できること',
      supportPhrase: '目標が見えやすいこと',
      fitTags: ['目標が見えやすい', '成果比較や記録更新がある', '前進を実感しやすい'],
      loadTags: ['目標や基準が見えにくい', '頑張りの手応えを感じにくい', '良くなったかどうかがわかりにくい']
    },
    N: {
      code: 'N',
      stage: 'motivation',
      name: '報酬志向',
      description: '評価、待遇、対価が明確だと納得して頑張りやすい傾向。',
      resultPhrase: '頑張りが評価や条件に返ってくること',
      supportPhrase: '頑張りが評価として見えやすいこと',
      fitTags: ['頑張りが評価として見えやすい', '条件や待遇が明確', '努力と見返りのつながりがわかりやすい'],
      loadTags: ['評価や条件が不透明', '努力がどう返るか見えにくい', '頑張りと見返りが結びつきにくい']
    },
    O: {
      code: 'O',
      stage: 'motivation',
      name: '安定志向',
      description: '見通しが立つ環境や落ち着いた働き方に安心感を持ちやすい傾向。',
      resultPhrase: '見通しが立ち、落ち着いて進められること',
      supportPhrase: '見通しが立つこと',
      fitTags: ['見通しが立つ', '落ち着いて進められる', '生活リズムや働き方が安定している'],
      loadTags: ['変化が激しすぎて見通しが立ちにくい', '落ち着く前に次の対応が来る', '生活リズムが崩れやすい']
    },
    P: {
      code: 'P',
      stage: 'motivation',
      name: '裁量志向',
      description: '自分で考えて進められる余地があると、意欲が高まりやすい傾向。',
      resultPhrase: '任された範囲の中で自分で工夫できること',
      supportPhrase: '裁量はあるが丸投げではないこと',
      fitTags: ['裁量はあるが丸投げではない', '自分なりの工夫ができる', '任される範囲が明確'],
      loadTags: ['細かく決められすぎて工夫しにくい', '自由だけあって支えがない', '自分で決められる余地がほとんどない']
    }
  };

  const TYPES = {
    H: {
      code: 'H',
      fullLabel: 'Type H｜ヒューマンケア型',
      label: 'ヒューマンケア型',
      icon: '🤝',
      summary: '人への配慮や支援を大切にし、意味や責任を感じられる場で力を発揮する',
      vision: '01｜諦めない介護',
      visionDescription: '「お客様自ら感じたり考えたり行動したりし続けること」をサポートし、感動のある豊かな「人間らしく生きる人生」を実現します。',
      traits: ['A', 'B', 'C', 'I', 'L']
    },
    I: {
      code: 'I',
      fullLabel: 'Type I｜イノベーター型',
      label: 'イノベーター型',
      icon: '💡',
      summary: '工夫や分析、主体性が強く、成長や興味、裁量がある場で伸びる',
      vision: '02｜真の介護DXへの挑戦',
      visionDescription: '効率化だけでなく、ケアの質の向上と経営の高度化も見据えた、オペレーションモデルのさらなる進化にチャレンジしていきます。',
      traits: ['D', 'E', 'F', 'J', 'K', 'P']
    },
    T: {
      code: 'T',
      fullLabel: 'Type T｜チームビルダー型',
      label: 'チームビルダー型',
      icon: '🏅',
      summary: '連携や正確さ、継続性があり、安定したチームの中で信頼を積み上げられる',
      vision: '03｜新たな価値を生み出す組織力の強化',
      visionDescription: '絶え間ない挑戦と未来像の実現に向け、自ら考えてやり抜く人材力や変化に耐えうる経営力といった総合的な組織力を身に付けます。',
      traits: ['C', 'G', 'H', 'L', 'O']
    },
    V: {
      code: 'V',
      fullLabel: 'Type V｜ビジョナリー型',
      label: 'ビジョナリー型',
      icon: '🌏',
      summary: '主体性と俯瞰性を持ち、意味や裁量、挑戦のある場で方向性をつくれる',
      vision: '04｜社会変革のための訴求と牽引',
      visionDescription: '持続可能な福祉を形づくるため、私たちの想いと行動を発信するとともに、社会を共振させ変化させるアプローチを追求していきます。',
      traits: ['D', 'F', 'I', 'M', 'P']
    }
  };

  const INSIGHT_PATTERNS = {
    strength: [
      {
        id: 'human-support',
        label: '対人支援型',
        primary: ['A', 'B'],
        secondary: ['C'],
        preferredTypes: ['H'],
        message: '人の気持ちや小さな変化に気づける力は、介護や支援の現場でとても大切な力です。利用者様が安心して過ごせる関係づくりや、周囲と連携しながら支える場面で、あなたの持ち味はきっと活きてきます。'
      },
      {
        id: 'improvement-driver',
        label: '改善推進型',
        primary: ['D', 'E', 'F'],
        preferredTypes: ['I'],
        message: '必要なことを自分から見つけたり、「もっと良くできるかも」と考えたりできる力は、これからの介護現場にとても必要な力です。日々のケアやチームの動きの中には、小さな工夫でより良くできることがたくさんあります。'
      },
      {
        id: 'stable-operator',
        label: '安定運営型',
        primary: ['C', 'G', 'H'],
        preferredTypes: ['T'],
        message: '丁寧に確認しながら、必要なことを着実に続けられる力は、利用者様の安心やチームの信頼を支える大切な力です。介護の仕事では、目立つ場面だけでなく、日々の積み重ねが大きな安心につながります。'
      },
      {
        id: 'leading-thinker',
        label: '牽引発信型',
        primary: ['D', 'F'],
        secondary: ['E'],
        preferredTypes: ['V'],
        message: '目の前のことに取り組むだけでなく、「なぜこれが必要なのか」「もっと良い形はないか」と考えられる力は、現場を前に進める大切な力です。介護や福祉の仕事には、正解が一つではない場面も多くあります。'
      },
      {
        id: 'balanced',
        label: 'バランス型',
        fallback: true,
        message: '人への配慮、チームでの動き方、工夫する力などを、状況に合わせて使い分けられるところがあなたの持ち味だと思います。介護や支援の現場では、相手や場面に応じて柔軟に動く力がとても大切になります。'
      }
    ],
    motivation: [
      {
        id: 'social-purpose',
        label: '社会的意義共鳴型',
        primary: ['I', 'L'],
        secondary: ['O'],
        preferredTypes: ['H'],
        message: '「誰かの役に立っている」と感じられることが、あなたの大きな原動力になりやすいのだと思います。善光会の仕事には、利用者様一人ひとりの生活や、その人らしい人生を支える場面がたくさんあります。'
      },
      {
        id: 'growth-challenge',
        label: '成長挑戦共鳴型',
        primary: ['J', 'P'],
        secondary: ['K'],
        preferredTypes: ['I'],
        message: '新しいことを学んだり、自分なりに工夫したりすることで、前向きな力が出やすいタイプかもしれません。善光会には、介護の現場経験だけでなく、ケアテックやDX、若手の挑戦など、学びを広げられる取り組みがあります。'
      },
      {
        id: 'stable-foundation',
        label: '安定基盤共鳴型',
        primary: ['O', 'N', 'L'],
        preferredTypes: ['T'],
        message: '安心できる土台があることで、自分の役割にしっかり向き合いやすいタイプかもしれません。善光会には、働き方や制度、チームで支え合う仕組みなど、落ち着いて仕事に向き合うための基盤があります。'
      },
      {
        id: 'industry-leading',
        label: '業界牽引共鳴型',
        primary: ['M', 'P'],
        secondary: ['I'],
        preferredTypes: ['V'],
        message: '目標に向かって前進することや、自分の工夫で成果を出すことにやりがいを感じやすいタイプかもしれません。善光会には、介護業界の課題に向き合いながら、新しい仕組みや支援のあり方に挑戦する姿勢があります。'
      },
      {
        id: 'curious-expansion',
        label: '探究拡張型',
        primary: ['K', 'J'],
        secondary: ['I'],
        preferredTypes: ['I', 'V'],
        message: '興味を持ったことを深く知りたい、学びを広げたいという気持ちが、あなたの原動力になりやすいのだと思います。善光会には、高齢者支援、障害福祉、在宅支援、介護テクノロジーなど、さまざまなテーマに触れられる機会があります。'
      }
    ]
  };

  const QUESTIONS = [
    { id: 'A-1', trait: 'A', text: '授業やバイトで、相手が話しにくそうにしているときは、すぐ用件に入るより話しやすい空気をつくろうとする。' },
    { id: 'E-1', trait: 'E', text: 'レポート作成や日々の作業を何度かやるうちに、「この順番のほうが楽だな」と工夫することがある。' },
    { id: 'C-1', trait: 'C', text: '授業のグループ課題やサークルの準備では、自分の担当だけでなく全体の進みも気になる。' },
    { id: 'G-1', trait: 'G', text: '課題の提出や送信の前に、抜けや間違いがないか一度見直すことが多い。' },
    { id: 'B-1', trait: 'B', text: '話している相手の表情や返事を見て、「今は伝わっていないかも」と感じることがある。' },
    { id: 'F-1', trait: 'F', text: '発表や作業がうまくいかなかったとき、「どこがダメだったのか」を振り返りたくなる。' },
    { id: 'D-1', trait: 'D', text: 'やることが見えたら、「やっておいて」と言われる前に手をつけることが多い。' },
    { id: 'H-1', trait: 'H', text: '目立つ役割でなくても、決めたことをコツコツ続けるのは苦になりにくい。' },

    { id: 'A-2', trait: 'A', text: '友人、後輩、初対面の人など、相手によって言い方や声のかけ方を変えることがある。' },
    { id: 'E-2', trait: 'E', text: 'バイトや日常の流れを見て、「こうしたらもっとやりやすいかも」と考えることがある。' },
    { id: 'C-2', trait: 'C', text: 'みんなの意見が割れたとき、どちらかに乗るより、いったん整理して話を進めることがある。' },
    { id: 'G-2', trait: 'G', text: '慣れている作業でも、必要な確認や手順は飛ばさないほうだ。' },
    { id: 'B-2', trait: 'B', text: 'グループ作業や初対面の集まりで、誰が困っていそうかに気づくほうだ。' },
    { id: 'F-2', trait: 'F', text: '新しい課題や役割では、いきなり動くより、まず全体の流れやルールをつかみたいほうだ。' },
    { id: 'D-2', trait: 'D', text: '指示が少し曖昧でも、止まるより先にできるところから動くほうだ。' },
    { id: 'H-2', trait: 'H', text: '忙しい時期でも、やることを順番に片づけていくほうが落ち着く。' },

    { id: 'I-1', trait: 'I', text: '課題やバイトでも、「これが誰の役に立つのか」が見えると頑張りやすい。' },
    { id: 'M-1', trait: 'M', text: '点数、順位、売上、記録など、目標が見えるとやる気が出やすい。' },
    { id: 'K-1', trait: 'K', text: '気になるテーマがあると、授業に必要な分以上に調べてしまうことがある。' },
    { id: 'O-1', trait: 'O', text: '予定ややることの見通しが立っているほうが、落ち着いて動きやすい。' },
    { id: 'L-1', trait: 'L', text: '自分の担当に抜けがあると、あとで気づいても確認し直したくなる。' },
    { id: 'P-1', trait: 'P', text: 'やり方を細かく決められるより、「ここは自分で考えていい」と言われるほうがやりやすい。' },
    { id: 'J-1', trait: 'J', text: '少し難しそうでも、自分が成長できそうな役割だと引き受けてみたくなる。' },
    { id: 'N-1', trait: 'N', text: '頑張りが評価、時給、任される役割として返ってくると、やる気が続きやすい。' },

    { id: 'I-2', trait: 'I', text: '頼まれた作業でも、「なぜこれをやるのか」がわかると動きやすい。' },
    { id: 'M-2', trait: 'M', text: '前より良い結果を出せたかどうかが、次のやる気につながりやすい。' },
    { id: 'K-2', trait: 'K', text: '「これ面白いな」と思える課題やテーマだと、時間を忘れて集中しやすい。' },
    { id: 'O-2', trait: 'O', text: '変化が多い毎日より、ある程度ペースが読める生活のほうが安心できる。' },
    { id: 'L-2', trait: 'L', text: '自分が引き受けたことは、できるだけ途中で手放さずに終わらせたい。' },
    { id: 'P-2', trait: 'P', text: '任される範囲が明確で、その中で自由に工夫できるとやる気が出る。' },
    { id: 'J-2', trait: 'J', text: '前はできなかったことができるようになると、次も挑戦したくなる。' },
    { id: 'N-2', trait: 'N', text: '将来の仕事を考えるとき、やりがいだけでなく給料や条件も大事だと思う。' }
  ].map((question) => ({
    ...question,
    stage: TRAITS[question.trait].stage
  }));

  const state = {
    currentIndex: 0,
    answers: new Array(QUESTIONS.length).fill(null),
    stagePrompt: null
  };

  const $ = (selector) => document.querySelector(selector);

  const screens = {
    start: $('#screen-start'),
    intro: $('#screen-intro'),
    stage: $('#screen-stage'),
    question: $('#screen-question'),
    loading: $('#screen-loading'),
    result: $('#screen-result')
  };

  function showScreen(name) {
    Object.values(screens).forEach((screen) => screen.classList.remove('is-active'));
    screens[name].classList.add('is-active');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderStagePrompt() {
    const prompt = state.stagePrompt;
    if (!prompt) return;

    const stage = STAGES[prompt.stageKey];
    $('#stage-kicker').textContent = prompt.stageKey === 'strength' ? 'STEP 1' : 'STEP 2';
    $('#stage-title').textContent = stage.step + '｜' + stage.title;
    $('#stage-lead').textContent = stage.introLead;

    const list = $('#stage-points');
    list.innerHTML = '';
    stage.points.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      list.appendChild(li);
    });

    const backButton = $('#btn-stage-back');
    const nextButton = $('#btn-stage-next');
    backButton.textContent = prompt.backTarget === 'intro' ? '戻る' : '前の質問へ戻る';
    nextButton.textContent = prompt.stageKey === 'strength' ? '第1段階をはじめる' : '第2段階へ進む';
  }

  function showStagePrompt(stageKey, nextIndex, backTarget, backIndex) {
    state.stagePrompt = { stageKey, nextIndex, backTarget, backIndex };
    renderStagePrompt();
    showScreen('stage');
  }

  function goFromStagePrompt() {
    if (!state.stagePrompt) return;
    state.currentIndex = state.stagePrompt.nextIndex;
    renderQuestion();
    showScreen('question');
  }

  function goBackFromStagePrompt() {
    if (!state.stagePrompt) return;
    if (state.stagePrompt.backTarget === 'question') {
      state.currentIndex = state.stagePrompt.backIndex;
      renderQuestion();
      showScreen('question');
      return;
    }
    showScreen('intro');
  }

  function renderQuestion() {
    const question = QUESTIONS[state.currentIndex];
    const stage = STAGES[question.stage];
    const total = QUESTIONS.length;
    const current = state.currentIndex + 1;

    $('#question-stage-step').textContent = stage.step;
    $('#question-stage-title').textContent = stage.title;
    $('#question-title').textContent = question.text;

    $('#q-current').textContent = String(current);
    $('#q-total').textContent = String(total);
    const progress = ((current - 1) / total) * 100;
    $('#progress-fill').style.width = progress + '%';
    const progressBar = document.querySelector('.progress-bar');
    progressBar.setAttribute('aria-valuemax', String(total));
    progressBar.setAttribute('aria-valuenow', String(current - 1));

    const grid = $('#answer-grid');
    const stored = state.answers[state.currentIndex];
    grid.innerHTML = '';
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
    slider.setAttribute('aria-label', '今の自分への近さ（1〜5）');
    slider.addEventListener('input', () => onSelectAnswer(Number(slider.value)));
    axis.appendChild(slider);

    const ticks = document.createElement('div');
    ticks.className = 'answer-ticks';
    for (let value = 1; value <= 5; value += 1) {
      const tick = document.createElement('button');
      tick.type = 'button';
      tick.className = 'tick' + (stored === value ? ' is-active' : '') + (value === 1 ? ' tick--edge-start' : value === 5 ? ' tick--edge-end' : '');
      tick.dataset.value = String(value);
      tick.style.setProperty('--pos', ((value - 1) / 4) * 100 + '%');
      tick.innerHTML =
        '<span class="tick-num">' + value + '</span>' +
        '<span class="tick-label">' + SCALE_TICK_LABELS[value - 1] + '</span>';
      tick.addEventListener('click', () => onSelectAnswer(value));
      ticks.appendChild(tick);
    }
    axis.appendChild(ticks);
    grid.appendChild(axis);

    const hint = document.createElement('p');
    hint.className = 'slider-hint';
    hint.textContent = 'スライダーを動かすか、数字をタップして回答';
    grid.appendChild(hint);

    const currentAnswer = document.createElement('p');
    currentAnswer.className = 'answer-current' + (stored === null ? ' is-empty' : '');
    currentAnswer.id = 'answer-current';
    currentAnswer.setAttribute('aria-live', 'polite');
    currentAnswer.textContent = stored === null ? '現在の回答：未回答' : '現在の回答：' + formatScaleValue(stored);
    grid.appendChild(currentAnswer);

    updateSliderFill(Number(slider.value));

    $('#btn-prev').disabled = state.currentIndex === 0;
    $('#btn-next').disabled = stored === null;
    if (state.currentIndex === 15) {
      $('#btn-next').textContent = '第2段階へ →';
    } else if (state.currentIndex === total - 1) {
      $('#btn-next').textContent = '結果を見る →';
    } else {
      $('#btn-next').textContent = '次の質問 →';
    }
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
      updateSliderFill(value);
    }
    $('#answer-grid').classList.remove('is-untouched');
    document.querySelectorAll('#answer-grid .tick').forEach((tick) => {
      tick.classList.toggle('is-active', Number(tick.dataset.value) === value);
    });

    const currentAnswer = document.getElementById('answer-current');
    if (currentAnswer) {
      currentAnswer.classList.remove('is-empty');
      currentAnswer.textContent = '現在の回答：' + formatScaleValue(value);
    }

    $('#btn-next').disabled = false;
  }

  function goPrev() {
    if (state.currentIndex === 0) return;
    state.currentIndex -= 1;
    renderQuestion();
  }

  function goNext() {
    if (state.answers[state.currentIndex] === null) return;
    if (state.currentIndex === 15) {
      showStagePrompt('motivation', 16, 'question', 15);
      return;
    }
    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
      return;
    }
    goToResult();
  }

  function calculateTraitScores() {
    const scores = {};
    Object.keys(TRAITS).forEach((code) => {
      scores[code] = {
        code,
        score: 0,
        count5: 0,
        count4: 0,
        stage: TRAITS[code].stage
      };
    });

    QUESTIONS.forEach((question, index) => {
      const answer = state.answers[index] || 0;
      const traitScore = scores[question.trait];
      traitScore.score += answer;
      if (answer === 5) traitScore.count5 += 1;
      if (answer === 4) traitScore.count4 += 1;
    });

    return scores;
  }

  function rankTraits(codes, traitScores) {
    const orderIndex = new Map(codes.map((code, index) => [code, index]));
    return [...codes].sort((left, right) => {
      const a = traitScores[left];
      const b = traitScores[right];
      if (b.score !== a.score) return b.score - a.score;
      if (b.count5 !== a.count5) return b.count5 - a.count5;
      if (b.count4 !== a.count4) return b.count4 - a.count4;
      return orderIndex.get(left) - orderIndex.get(right);
    });
  }

  function calculateTypeScores(traitScores) {
    const scores = {};
    TYPE_ORDER.forEach((typeCode) => {
      const type = TYPES[typeCode];
      const total = type.traits.reduce((sum, traitCode) => sum + traitScores[traitCode].score, 0);
      scores[typeCode] = Number((total / type.traits.length).toFixed(2));
    });
    return scores;
  }

  function rankTypes(typeScores) {
    return [...TYPE_ORDER].sort((left, right) => {
      if (typeScores[right] !== typeScores[left]) return typeScores[right] - typeScores[left];
      return TYPE_ORDER.indexOf(left) - TYPE_ORDER.indexOf(right);
    });
  }

  function buildIntegratedComment(strengthRank, motivationRank) {
    const strengthA = TRAITS[strengthRank[0]].resultPhrase;
    const strengthB = TRAITS[strengthRank[1]].resultPhrase;
    const motivationA = TRAITS[motivationRank[0]].resultPhrase;
    const motivationB = TRAITS[motivationRank[1]].resultPhrase;

    return [
      'あなたは、' + strengthA + '傾向と、' + strengthB + '傾向が特に表れやすいタイプです。',
      motivationA + 'ことや、' + motivationB + 'ことがそろうと、持ち味がより発揮されやすくなります。'
    ].join('');
  }

  function renderFeatureList(target, codes, traitScores) {
    target.innerHTML = '';
    codes.forEach((code, index) => {
      const item = document.createElement('div');
      item.className = 'feature-item';
      item.innerHTML =
        '<div class="feature-item__rank">' + (index + 1) + '</div>' +
        '<div class="feature-item__body">' +
          '<div class="feature-item__name-row">' +
            '<p class="feature-item__name">' + TRAITS[code].name + '</p>' +
            '<span class="feature-item__score">' + traitScores[code].score + ' / 10</span>' +
          '</div>' +
          '<p class="feature-item__desc">' + TRAITS[code].description + '</p>' +
        '</div>';
      target.appendChild(item);
    });
  }

  function scoreInsightPattern(pattern, rankedCodes, traitScores, mainTypeCode) {
    const rankWeights = [3.6, 2.4, 1.5];
    let score = 0;
    let primaryMatches = 0;
    let secondaryMatches = 0;

    rankedCodes.slice(0, 3).forEach((code, index) => {
      const rankWeight = rankWeights[index] || 1;
      if (pattern.primary && pattern.primary.includes(code)) {
        primaryMatches += 1;
        score += (rankWeight * 2.1) + (traitScores[code].score * 0.12);
      } else if (pattern.secondary && pattern.secondary.includes(code)) {
        secondaryMatches += 1;
        score += (rankWeight * 1.15) + (traitScores[code].score * 0.06);
      }
    });

    if (pattern.preferredTypes && pattern.preferredTypes.includes(mainTypeCode)) {
      score += 1.4;
    }

    return {
      pattern,
      score,
      primaryMatches,
      secondaryMatches,
      totalMatches: primaryMatches + secondaryMatches
    };
  }

  function selectInsightPattern(stageKey, rankedCodes, traitScores, mainTypeCode) {
    const patterns = INSIGHT_PATTERNS[stageKey];
    const scoredPatterns = patterns
      .map((pattern) => scoreInsightPattern(pattern, rankedCodes, traitScores, mainTypeCode))
      .sort((left, right) => {
        if (right.score !== left.score) return right.score - left.score;
        if (right.primaryMatches !== left.primaryMatches) return right.primaryMatches - left.primaryMatches;
        return right.totalMatches - left.totalMatches;
      });

    const best = scoredPatterns[0];
    const second = scoredPatterns[1];
    const fallback = patterns.find((pattern) => pattern.fallback);

    if (stageKey === 'strength') {
      const isAmbiguous = second && (best.score - second.score) < 1.2 && best.primaryMatches <= 1;
      if (best.totalMatches < 2 || isAmbiguous) {
        return fallback || best.pattern;
      }
    }

    if (stageKey === 'motivation' && best.totalMatches === 0) {
      return patterns.find((pattern) => pattern.id === 'social-purpose') || best.pattern;
    }

    return best.pattern;
  }

  function renderInsightMessage(target, message) {
    target.textContent = message;
  }

  function renderScoreGroups(traitScores) {
    const container = $('#score-groups');
    container.innerHTML = '';

    STAGE_ORDER.forEach((stageKey) => {
      const stage = STAGES[stageKey];
      const group = document.createElement('section');
      group.className = 'score-group';

      const title = document.createElement('h4');
      title.className = 'score-group__title';
      title.textContent = stage.step + '｜' + stage.title;
      group.appendChild(title);

      const body = document.createElement('div');
      body.className = 'score-group__body';

      const chartWrap = document.createElement('div');
      chartWrap.className = 'chart-wrap';
      chartWrap.appendChild(createRadarChart(stageKey, TRAIT_ORDER[stageKey], traitScores));
      body.appendChild(chartWrap);

      const legendWrap = document.createElement('div');
      legendWrap.className = 'score-group__legend';

      const note = document.createElement('p');
      note.className = 'score-note';
      note.textContent = '外側ほどスコアが高くなります。';
      legendWrap.appendChild(note);

      const legend = document.createElement('ul');
      legend.className = 'score-legend';

      TRAIT_ORDER[stageKey].forEach((code) => {
        const item = document.createElement('li');
        item.innerHTML =
          '<span class="legend-swatch" style="background:' + TRAIT_CHART_COLORS[code] + ';"></span>' +
          '<span class="legend-code">' + code + '</span>' +
          '<span class="legend-name">' + TRAITS[code].name + '</span>' +
          '<span class="legend-score">' + traitScores[code].score + ' / 10</span>';
        legend.appendChild(item);
      });

      legendWrap.appendChild(legend);
      body.appendChild(legendWrap);
      group.appendChild(body);

      container.appendChild(group);
    });
  }

  function createRadarChart(stageKey, codes, traitScores) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    const size = 380;
    const center = size / 2;
    const radius = 112;
    const labelRadius = 148;
    const stageStyle = STAGE_CHART_STYLES[stageKey];
    const pointValues = codes.map((code) => traitScores[code].score);

    svg.setAttribute('class', 'radar-chart');
    svg.setAttribute('viewBox', '0 0 ' + size + ' ' + size);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', STAGES[stageKey].title + 'のスコアを表すレーダーチャート');

    const grid = document.createElementNS(SVG_NS, 'g');
    grid.setAttribute('class', 'radar-chart__grid');

    RING_LEVELS.forEach((level) => {
      const ring = document.createElementNS(SVG_NS, 'polygon');
      ring.setAttribute('points', buildPolygonPoints(codes, radius * (level / 10), center, center));
      grid.appendChild(ring);

      const tickPoint = polarToCartesian(center, center, radius * (level / 10), -Math.PI / 2);
      const tickLabel = document.createElementNS(SVG_NS, 'text');
      tickLabel.setAttribute('class', 'radar-chart__scale');
      tickLabel.setAttribute('x', String(tickPoint.x + 8));
      tickLabel.setAttribute('y', String(tickPoint.y + 4));
      tickLabel.textContent = String(level);
      grid.appendChild(tickLabel);
    });

    codes.forEach((_code, index) => {
      const axis = document.createElementNS(SVG_NS, 'line');
      const endPoint = polarToCartesian(center, center, radius, getAngle(index, codes.length));
      axis.setAttribute('x1', String(center));
      axis.setAttribute('y1', String(center));
      axis.setAttribute('x2', String(endPoint.x));
      axis.setAttribute('y2', String(endPoint.y));
      axis.setAttribute('class', 'radar-chart__axis');
      grid.appendChild(axis);
    });

    svg.appendChild(grid);

    const area = document.createElementNS(SVG_NS, 'polygon');
    area.setAttribute('class', 'radar-chart__area');
    area.setAttribute('points', buildValuePoints(codes, pointValues, radius, center, center));
    area.setAttribute('stroke', stageStyle.stroke);
    area.setAttribute('fill', stageStyle.fill);
    svg.appendChild(area);

    codes.forEach((code, index) => {
      const valuePoint = polarToCartesian(
        center,
        center,
        radius * (traitScores[code].score / 10),
        getAngle(index, codes.length)
      );
      const marker = document.createElementNS(SVG_NS, 'circle');
      marker.setAttribute('class', 'radar-chart__point');
      marker.setAttribute('cx', String(valuePoint.x));
      marker.setAttribute('cy', String(valuePoint.y));
      marker.setAttribute('r', '4.5');
      marker.setAttribute('fill', TRAIT_CHART_COLORS[code]);
      svg.appendChild(marker);

      const labelPoint = polarToCartesian(center, center, labelRadius, getAngle(index, codes.length));
      const badge = document.createElementNS(SVG_NS, 'g');
      badge.setAttribute('class', 'radar-chart__badge');
      badge.setAttribute('transform', 'translate(' + labelPoint.x + ' ' + labelPoint.y + ')');

      const badgeCircle = document.createElementNS(SVG_NS, 'circle');
      badgeCircle.setAttribute('r', '12');
      badgeCircle.setAttribute('fill', TRAIT_CHART_COLORS[code]);
      badge.appendChild(badgeCircle);

      const badgeText = document.createElementNS(SVG_NS, 'text');
      badgeText.setAttribute('text-anchor', 'middle');
      badgeText.setAttribute('dominant-baseline', 'central');
      badgeText.textContent = code;
      badge.appendChild(badgeText);

      svg.appendChild(badge);
    });

    return svg;
  }

  function buildPolygonPoints(codes, radius, centerX, centerY) {
    return codes.map((_code, index) => {
      const point = polarToCartesian(centerX, centerY, radius, getAngle(index, codes.length));
      return point.x.toFixed(2) + ',' + point.y.toFixed(2);
    }).join(' ');
  }

  function buildValuePoints(codes, values, radius, centerX, centerY) {
    return values.map((value, index) => {
      const point = polarToCartesian(centerX, centerY, radius * (value / 10), getAngle(index, codes.length));
      return point.x.toFixed(2) + ',' + point.y.toFixed(2);
    }).join(' ');
  }

  function getAngle(index, total) {
    return (Math.PI * 2 * index / total) - (Math.PI / 2);
  }

  function polarToCartesian(centerX, centerY, radius, angle) {
    return {
      x: centerX + Math.cos(angle) * radius,
      y: centerY + Math.sin(angle) * radius
    };
  }

  function goToResult() {
    showScreen('loading');
    setTimeout(() => {
      renderResult();
      showScreen('result');
    }, 700);
  }

  function renderResult() {
    const traitScores = calculateTraitScores();
    const strengthRank = rankTraits(TRAIT_ORDER.strength, traitScores);
    const motivationRank = rankTraits(TRAIT_ORDER.motivation, traitScores);
    const typeScores = calculateTypeScores(traitScores);
    const typeRank = rankTypes(typeScores);
    const mainType = TYPES[typeRank[0]];
    const strengthInsight = selectInsightPattern('strength', strengthRank, traitScores, mainType.code);
    const motivationInsight = selectInsightPattern('motivation', motivationRank, traitScores, mainType.code);

    $('#result-icon').textContent = mainType.icon;
    $('#result-title').textContent = mainType.fullLabel;
    $('#result-type-summary').textContent = mainType.summary;
    $('#result-catch').textContent = buildIntegratedComment(strengthRank, motivationRank);
    $('#result-vision-title').textContent = mainType.vision;
    $('#result-vision-desc').textContent = mainType.visionDescription;

    renderFeatureList($('#result-strengths'), strengthRank.slice(0, 3), traitScores);
    renderFeatureList($('#result-motivations'), motivationRank.slice(0, 3), traitScores);
    renderInsightMessage($('#result-scenes-message'), strengthInsight.message);
    renderInsightMessage($('#result-company-message'), motivationInsight.message);

    renderScoreGroups(traitScores);
  }

  async function shareResult() {
    const traitScores = calculateTraitScores();
    const strengthRank = rankTraits(TRAIT_ORDER.strength, traitScores);
    const typeScores = calculateTypeScores(traitScores);
    const mainType = TYPES[rankTypes(typeScores)[0]];
    const text = '善光会 適性診断テストの結果：' + mainType.label + ' / 強み上位：' + strengthRank.slice(0, 2).map((code) => TRAITS[code].name).join('・');
    const url = location.href.split('#')[0];

    if (navigator.share) {
      try {
        await navigator.share({ title: '善光会 適性診断テスト', text, url });
        return;
      } catch (_error) {
        // fallback to clipboard
      }
    }

    const feedback = $('#share-feedback');
    try {
      await navigator.clipboard.writeText(text + ' ' + url);
      feedback.textContent = '結果テキストとURLをコピーしました';
      feedback.hidden = false;
      setTimeout(() => {
        feedback.hidden = true;
      }, 2400);
    } catch (_error) {
      feedback.textContent = 'お使いの環境ではシェアに対応していません';
      feedback.hidden = false;
    }
  }

  function restart() {
    state.currentIndex = 0;
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.stagePrompt = null;
    showScreen('start');
  }

  function setupIntroScalePreview() {
    const slider = $('#intro-scale-range');
    if (!slider) return;

    const ticks = Array.from(document.querySelectorAll('.intro-scale-ticks .intro-tick'));
    const updatePreview = () => {
      const value = Number(slider.value);
      const ratio = ((value - 1) / 4) * 100;
      slider.style.background =
        'linear-gradient(to right,' +
        ' var(--color-primary) 0%,' +
        ' var(--color-primary) ' + ratio + '%,' +
        ' #dce3ec ' + ratio + '%,' +
        ' #dce3ec 100%)';
      ticks.forEach((tick) => {
        tick.classList.toggle('is-active', Number(tick.style.getPropertyValue('--pos').replace('%', '')) === ratio);
      });
    };

    slider.addEventListener('input', updatePreview);
    updatePreview();
  }

  function openDebugResultIfRequested() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('debug') !== 'result') return;

    // Deterministic mock answers for quick result-screen checks.
    state.answers = QUESTIONS.map((_question, index) => (index % 5) + 1);
    state.currentIndex = QUESTIONS.length - 1;
    state.stagePrompt = null;
    renderResult();
    showScreen('result');
  }

  function init() {
    $('#q-total').textContent = String(QUESTIONS.length);
    document.querySelector('.progress-bar').setAttribute('aria-valuemax', String(QUESTIONS.length));

    $('#btn-start').addEventListener('click', () => showScreen('intro'));
    $('#btn-back-to-start').addEventListener('click', () => showScreen('start'));
    $('#btn-begin').addEventListener('click', () => {
      showStagePrompt('strength', 0, 'intro', 0);
    });
    $('#btn-stage-back').addEventListener('click', goBackFromStagePrompt);
    $('#btn-stage-next').addEventListener('click', goFromStagePrompt);
    $('#btn-prev').addEventListener('click', goPrev);
    $('#btn-next').addEventListener('click', goNext);
    $('#btn-share').addEventListener('click', shareResult);
    $('#btn-restart').addEventListener('click', restart);

    document.addEventListener('keydown', (event) => {
      if (!screens.question.classList.contains('is-active')) return;

      const number = Number(event.key);
      if (number >= 1 && number <= 5) {
        event.preventDefault();
        onSelectAnswer(number);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      }
    });

    setupIntroScalePreview();
    openDebugResultIfRequested();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
