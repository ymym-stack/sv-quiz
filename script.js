const questions = [
    // founder
    { id: 1, text: "我经常会认真想：这个想法有没有可能做成产品，甚至做成公司。", dimension: "founder" },
    { id: 2, text: "相比稳定，我其实更容易被“自己做点大的”这件事打动。", dimension: "founder" },
  
    // engineer
    { id: 3, text: "我对代码质量、结构和命名细节有点不必要的执着。", dimension: "engineer" },
    { id: 4, text: "比起讲故事，我更相信把东西真的做对。", dimension: "engineer" },
  
    // corp
    { id: 5, text: "稳定收入、成熟流程和明确边界，会让我很有安全感。", dimension: "corp" },
    { id: 6, text: "只要钱到位、节奏可控，我可以在一个大公司待很久。", dimension: "corp" },
  
    // pm
    { id: 7, text: "我相信大多数问题，最终都可以靠沟通、对齐和会议推进解决。", dimension: "pm" },
    { id: 8, text: "我经常会下意识把很多事情整理成优先级、路径和 roadmap。", dimension: "pm" },
  
    // house
    { id: 9, text: "我刷房产网站的频率，高于一个正常人应有的水平。", dimension: "house" },
    { id: 10, text: "学区、利率、首付和通勤，这些词对我有一种奇怪的吸引力。", dimension: "house" },
  
    // trader
    { id: 11, text: "股票、RSU、基金或币价的波动，会真实影响我的心情。", dimension: "trader" },
    { id: 12, text: "我偶尔会觉得，工作只是现金流，真正刺激的是看资产曲线。", dimension: "trader" },
  
    // partner
    { id: 13, text: "比起职业光环，我其实更想要一个稳定、舒服、能一起过日子的生活。", dimension: "partner" },
    { id: 14, text: "我愿意为了关系和家庭安排，主动调整工作节奏或职业选择。", dimension: "partner" },
  
    // remote
    { id: 15, text: "如果可以，我希望尽量少去办公室，长期 remote 最好。", dimension: "remote" },
    { id: 16, text: "我已经掌握了让自己看起来很忙、同时尽量保留精力给自己的能力。", dimension: "remote" },
  
    // frugal
    { id: 17, text: "公司福利、免费午饭、积分返现、coupon 这些，我会认真计算值不值。", dimension: "frugal" },
    { id: 18, text: "在消费这件事上，我更在意性价比，而不是单纯图省事。", dimension: "frugal" },
  
    // burnout
    { id: 19, text: "我经常想：要不要换工作、换赛道，甚至换一种活法。", dimension: "burnout" },
    { id: 20, text: "我偶尔会在看起来一切正常的时候，突然对当前生活产生很具体的虚无感。", dimension: "burnout" }
  ];
  
  const results = {
    founder: {
      title: "硅谷创业卷王",
      tag: "叙事驱动型高风险人格",
      desc: "你不是在上班，你是在给人生写 pitch deck。别人喝咖啡是提神，你喝咖啡是为了继续相信愿景。",
      extra: "高危特征：看到任何需求都想说“这个能不能产品化”。"
    },
    engineer: {
      title: "冷静技术核武器",
      tag: "沉默但高杀伤力",
      desc: "你可能不爱输出情绪，但会输出稳定、狠、准的技术判断。团队真正慌的时候，通常会开始找你。",
      extra: "高危特征：觉得 80% 的问题都源于别人没想清楚。"
    },
    corp: {
      title: "稳定型大厂牛马",
      tag: "系统内高适配生物",
      desc: "你理解流程，尊重流程，也被流程塑造。你不一定热爱这套系统，但你确实很会在系统里活下去。",
      extra: "高危特征：每年都说要走，但 vesting 一来又冷静了。"
    },
    pm: {
      title: "战略型产品操盘手",
      tag: "开会与表达双修",
      desc: "你相信语言能推动世界。哪怕事情还没做成，只要 narrative 够完整，你就已经先赢一半。",
      extra: "高危特征：把人生也看成一个需要 quarterly planning 的项目。"
    },
    house: {
      title: "湾区房产执念体",
      tag: "房价敏感型生存者",
      desc: "你的未来感，经常体现在首付、利率、学区和通勤上。别人刷短视频，你刷 Zillow。",
      extra: "高危特征：把“这房还行”说得像在点评一个创业项目。"
    },
    trader: {
      title: "市场情绪共振体",
      tag: "曲线决定人格",
      desc: "你的人格稳定性和市场波动率通常呈负相关。代码是工作，盯盘才是你的精神生活。",
      extra: "高危特征：涨的时候觉得自己理解宏观，跌的时候觉得世界欠你解释。"
    },
    partner: {
      title: "关系优先型生活家",
      tag: "人生不是单线程程序",
      desc: "你很清楚，工作只是生活的一部分，不是全部。你对“过日子”这件事有一种成熟且实际的理解。",
      extra: "高危特征：比起升职，更在意晚饭吃什么、跟谁吃。"
    },
    remote: {
      title: "分布式摸鱼工程师",
      tag: "在线但不可观测",
      desc: "你已经掌握了新时代劳动的核心技能：让 Slack 显示你很活跃，同时把真实精力留给自己。",
      extra: "高危特征：消息秒回，但人未必在电脑前。"
    },
    frugal: {
      title: "成本优化型生存专家",
      tag: "ROI 脑支配日常",
      desc: "你不是抠，你只是对资源配置有纪律。免费午饭、积分返现、coupon 和羊毛，在你这里都属于严肃议题。",
      extra: "高危特征：把食堂当二级市场来研究。"
    },
    burnout: {
      title: "灵魂出走观察者",
      tag: "身体在 commit，灵魂在 quit",
      desc: "你仍然能完成任务，甚至看起来很正常，但你内心已经开始旁观这一切。你不是不行，你只是开始怀疑这游戏值不值得继续打。",
      extra: "高危特征：在工位上思考人生意义的频率高于正常阈值。"
    }
  };
  
  const scoreMap = { agree: 2, neutral: 1, disagree: 0 };
  const scores = {};
  Object.keys(results).forEach(k => scores[k] = 0);
  
  let currentIndex = -1;
  
  const app = document.getElementById("app");
  
  function renderStart() {
    app.innerHTML = `
      <div class="card">
        <h1 class="title">测测你是硅谷哪种人设</h1>
        <div class="subtitle">
          一个戏谑、轻松、刻板印象拉满的小测试。<br />
          一共 ${questions.length} 题，每题只选：认同 / 一般 / 不认同。
        </div>
        <button class="primary" onclick="startQuiz()">开始测试</button>
      </div>
    `;
  }
  
  function startQuiz() {
    currentIndex = 0;
    renderQuestion();
  }
  
  function selectAnswer(type) {
    const q = questions[currentIndex];
    scores[q.dimension] += scoreMap[type];
    currentIndex += 1;
  
    if (currentIndex >= questions.length) {
      renderResult();
    } else {
      renderQuestion();
    }
  }
  
  function renderQuestion() {
    const q = questions[currentIndex];
    const percent = Math.round((currentIndex / questions.length) * 100);
  
    app.innerHTML = `
      <div class="card">
        <div class="progress-wrap">
          <div class="progress-text">第 ${currentIndex + 1} / ${questions.length} 题</div>
          <div class="progress-bar">
            <div class="progress-inner" style="width:${percent}%"></div>
          </div>
        </div>
  
        <div class="question">${q.text}</div>
  
        <div class="button-group">
          <button class="option" onclick="selectAnswer('agree')">认同</button>
          <button class="option" onclick="selectAnswer('neutral')">一般</button>
          <button class="option" onclick="selectAnswer('disagree')">不认同</button>
        </div>
      </div>
    `;
  }
  
  function getSortedScores() {
    return Object.entries(scores).sort((a, b) => b[1] - a[1]);
  }
  
  function renderResult() {
    const sorted = getSortedScores();
    const topKey = sorted[0][0];
    const secondKey = sorted[1][0];
  
    const top = results[topKey];
    const second = results[secondKey];
  
    app.innerHTML = `
      <div class="card">
        <div class="result-tag">${top.tag}</div>
        <h1 class="result-title">你的结果是：${top.title}</h1>
        <div class="result-desc">${top.desc}</div>
  
        <div class="result-box">
          <strong>补充诊断：</strong><br />
          ${top.extra}
        </div>
  
        <div class="result-box">
          <strong>隐藏副人格：</strong><br />
          ${second.title}
        </div>
  
        <div class="button-group">
          <button class="primary" onclick="copyShareText()">复制分享文案</button>
          <button class="secondary" onclick="restartQuiz()">重新测试</button>
        </div>
  
        <div class="footer-note">友情提示：结果仅供娱乐，不构成职业建议、婚恋建议或湾区购房建议。</div>
      </div>
    `;
  }
  
  function copyShareText() {
    const sorted = getSortedScores();
    const topKey = sorted[0][0];
    const top = results[topKey];
  
    const text = `我测出来是【${top.title}】\n${top.desc}\n来测测你在硅谷是哪种人设：${window.location.href}`;
  
    navigator.clipboard.writeText(text)
      .then(() => alert("分享文案已复制"))
      .catch(() => alert("复制失败，请手动复制链接"));
  }
  
  function restartQuiz() {
    Object.keys(scores).forEach(k => scores[k] = 0);
    currentIndex = -1;
    renderStart();
  }
  
  renderStart();
