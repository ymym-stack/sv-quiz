const questions = [
  // A/L 事业驱动 vs 生活驱动
  { id: 1, text: "即使没有明确奖励，我也会主动给自己加目标。", axis: "AL", direction: "A" },
  { id: 2, text: "当别人明显比我更快往上走时，我会有点在意。", axis: "AL", direction: "A" },
  { id: 3, text: "比起继续升级打怪，我更在意日常生活是否舒服顺手。", axis: "AL", direction: "L" },
  { id: 4, text: "如果一份工作明显影响睡眠、关系或身心状态，我会认真考虑降速。", axis: "AL", direction: "L" },

  // R/S 风险偏好 vs 稳定偏好
  { id: 5, text: "我愿意用稳定性去换更高的上限。", axis: "RS", direction: "R" },
  { id: 6, text: "只要值得，我能接受阶段性的混乱和不确定。", axis: "RS", direction: "R" },
  { id: 7, text: "明确、可预期、长期稳定的路径会让我更安心。", axis: "RS", direction: "S" },
  { id: 8, text: "遇到重大选择时，我通常会优先考虑保底，而不是天花板。", axis: "RS", direction: "S" },

  // T/N 技术实现 vs 叙事协调
  { id: 9, text: "我对实现细节、结构和逻辑正确性很敏感。", axis: "TN", direction: "T" },
  { id: 10, text: "比起开会解释，我更想把东西直接做出来。", axis: "TN", direction: "T" },
  { id: 11, text: "我觉得很多事情的关键，不只是做不做，而是怎么讲。", axis: "TN", direction: "N" },
  { id: 12, text: "我会很自然地去想优先级、对齐、推进节奏和整体叙事。", axis: "TN", direction: "N" },

  // O/F 组织依附 vs 自由弹性
  { id: 13, text: "我在结构清晰、分工明确的团队里更容易发挥。", axis: "OF", direction: "O" },
  { id: 14, text: "我并不排斥流程，只要它能减少混乱。", axis: "OF", direction: "O" },
  { id: 15, text: "如果可以，我希望工作安排尽可能由自己掌控。", axis: "OF", direction: "F" },
  { id: 16, text: "我会本能地抵触被过度同步、过度到场或过度管理。", axis: "OF", direction: "F" },

  // C/E 消费松弛 vs 资源精算
  { id: 17, text: "为了省一点钱专门折腾太多，在我看来不太值。", axis: "CE", direction: "C" },
  { id: 18, text: "只要能省心省时间，我愿意多花一点。", axis: "CE", direction: "C" },
  { id: 19, text: "我会认真计算福利、积分、coupon、报销这些东西值不值。", axis: "CE", direction: "E" },
  { id: 20, text: "看到房贷利率、食堂价格、套餐差价，我会下意识做比较。", axis: "CE", direction: "E" }
];

const archetypes = {
  founder: {
    title: "创业卷王",
    tag: "叙事驱动型高风险人格",
    desc: "你不是在上班，你是在给人生写 pitch deck。别人喝咖啡是提神，你喝咖啡是为了继续相信愿景。",
    extra: "高危特征：看到任何需求都想说“这个能不能产品化”。",
    target: { A: 8, L: 0, R: 8, S: 0, T: 5, N: 6, O: 2, F: 7, C: 3, E: 5 }
  },
  engineer: {
    title: "技术高手",
    tag: "沉默但高杀伤力",
    desc: "你可能不爱输出情绪，但会输出稳定、狠、准的技术判断。团队真正慌的时候，通常会开始找你。",
    extra: "高危特征：觉得 80% 的问题都源于别人没想清楚。",
    target: { A: 6, L: 2, R: 4, S: 4, T: 8, N: 1, O: 4, F: 4, C: 4, E: 5 }
  },
  corp: {
    title: "稳定牛马",
    tag: "系统内高适配生物",
    desc: "你理解流程，尊重流程，也被流程塑造。你不一定热爱这套系统，但你确实很会在系统里活下去。",
    extra: "高危特征：每年都说要走，但 vesting 一来又冷静了。",
    target: { A: 6, L: 2, R: 1, S: 8, T: 4, N: 4, O: 8, F: 1, C: 4, E: 5 }
  },
  pm: {
    title: "产品经理王者",
    tag: "开会与表达双修",
    desc: "你相信语言能推动世界。哪怕事情还没做成，只要 narrative 够完整，你就已经先赢一半。",
    extra: "高危特征：把人生也看成一个需要 quarterly planning 的项目。",
    target: { A: 7, L: 1, R: 5, S: 3, T: 2, N: 8, O: 7, F: 2, C: 4, E: 4 }
  },
  house: {
    title: "房奴预备役",
    tag: "房价敏感型生存者",
    desc: "你的未来感，经常体现在首付、利率、学区和通勤上。别人刷短视频，你刷 Zillow。",
    extra: "高危特征：把“这房还行”说得像在点评一个创业项目。",
    target: { A: 4, L: 4, R: 1, S: 8, T: 3, N: 3, O: 5, F: 3, C: 1, E: 8 }
  },
  trader: {
    title: "投资赌徒",
    tag: "曲线决定人格",
    desc: "你的人格稳定性和市场波动率通常呈负相关。代码是工作，盯盘才是你的精神生活。",
    extra: "高危特征：涨的时候觉得自己理解宏观，跌的时候觉得世界欠你解释。",
    target: { A: 6, L: 2, R: 8, S: 0, T: 3, N: 4, O: 2, F: 7, C: 5, E: 3 }
  },
  partner: {
    title: "娇夫 / 娇妻",
    tag: "人生不是单线程程序",
    desc: "你很清楚，工作只是生活的一部分，不是全部。你对“过日子”这件事有一种成熟且实际的理解。",
    extra: "高危特征：比起升职，更在意晚饭吃什么、跟谁吃。",
    target: { A: 1, L: 8, R: 2, S: 7, T: 3, N: 4, O: 4, F: 4, C: 5, E: 5 }
  },
  remote: {
    title: "摸鱼大师",
    tag: "在线但不可观测",
    desc: "你已经掌握了新时代劳动的核心技能：让 Slack 显示你很活跃，同时把真实精力留给自己。",
    extra: "高危特征：消息秒回，但人未必在电脑前。",
    target: { A: 2, L: 6, R: 4, S: 4, T: 4, N: 3, O: 0, F: 8, C: 5, E: 4 }
  },
  frugal: {
    title: "抠门食堂专家",
    tag: "ROI 脑支配日常",
    desc: "你不是抠，你只是对资源配置有纪律。免费午饭、积分返现、coupon 和羊毛，在你这里都属于严肃议题。",
    extra: "高危特征：把食堂当二级市场来研究。",
    target: { A: 3, L: 5, R: 3, S: 5, T: 3, N: 2, O: 4, F: 4, C: 0, E: 8 }
  },
  burnout: {
    title: "灵魂出走打工人",
    tag: "身体在 commit，灵魂在 quit",
    desc: "你仍然能完成任务，甚至看起来很正常，但你内心已经开始旁观这一切。你不是不行，你只是开始怀疑这游戏值不值得继续打。",
    extra: "高危特征：在工位上思考人生意义的频率高于正常阈值。",
    target: { A: 1, L: 5, R: 3, S: 3, T: 4, N: 3, O: 0, F: 5, C: 4, E: 4 }
  }
};

const axisPairs = {
  AL: ["A", "L"],
  RS: ["R", "S"],
  TN: ["T", "N"],
  OF: ["O", "F"],
  CE: ["C", "E"]
};

const scoreMap = {
  agree: 2,
  neutral: 1,
  disagree: 0
};

const dimensionScores = {
  A: 0, L: 0,
  R: 0, S: 0,
  T: 0, N: 0,
  O: 0, F: 0,
  C: 0, E: 0
};

let currentIndex = -1;

const app = document.getElementById("app");

function renderStart() {
  app.innerHTML = `
    <div class="card">
      <h1 class="title">测测你是硅谷哪种人设</h1>
      <div class="subtitle">
        一个戏谑、轻松，但底层结构认真一点的小测试。<br />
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

function resetScores() {
  Object.keys(dimensionScores).forEach((key) => {
    dimensionScores[key] = 0;
  });
}

function selectAnswer(type) {
  const q = questions[currentIndex];
  const [left, right] = axisPairs[q.axis];
  const value = scoreMap[type];

  if (q.direction === left) {
    dimensionScores[left] += value;
  } else if (q.direction === right) {
    dimensionScores[right] += value;
  }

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

function getTypeCode() {
  const code = [
    dimensionScores.A >= dimensionScores.L ? "A" : "L",
    dimensionScores.R >= dimensionScores.S ? "R" : "S",
    dimensionScores.T >= dimensionScores.N ? "T" : "N",
    dimensionScores.O >= dimensionScores.F ? "O" : "F",
    dimensionScores.C >= dimensionScores.E ? "C" : "E"
  ];

  return code.join("");
}

function getUserVector() {
  return { ...dimensionScores };
}

function getDistance(user, target) {
  let sum = 0;
  Object.keys(target).forEach((key) => {
    sum += Math.pow((user[key] || 0) - target[key], 2);
  });
  return sum;
}

function getSortedArchetypes() {
  const user = getUserVector();

  return Object.entries(archetypes)
    .map(([key, value]) => {
      return {
        key,
        ...value,
        distance: getDistance(user, value.target)
      };
    })
    .sort((a, b) => a.distance - b.distance);
}

function getAxisSummary(left, right, leftLabel, rightLabel) {
  const leftScore = dimensionScores[left];
  const rightScore = dimensionScores[right];
  const diff = Math.abs(leftScore - rightScore);

  let leaning = "";
  if (leftScore > rightScore) {
    leaning = diff >= 3 ? `明显偏 ${leftLabel}` : `略偏 ${leftLabel}`;
  } else if (rightScore > leftScore) {
    leaning = diff >= 3 ? `明显偏 ${rightLabel}` : `略偏 ${rightLabel}`;
  } else {
    leaning = "比较均衡";
  }

  return `${leftLabel} ${leftScore} / ${rightLabel} ${rightScore} · ${leaning}`;
}

function renderResult() {
  const sorted = getSortedArchetypes();
  const top = sorted[0];
  const second = sorted[1];
  const typeCode = getTypeCode();

  const axisSummary = [
    getAxisSummary("A", "L", "事业驱动", "生活驱动"),
    getAxisSummary("R", "S", "风险偏好", "稳定偏好"),
    getAxisSummary("T", "N", "技术实现", "叙事协调"),
    getAxisSummary("O", "F", "组织依附", "自由弹性"),
    getAxisSummary("C", "E", "消费松弛", "资源精算")
  ];

  app.innerHTML = `
    <div class="card">
      <div class="result-tag">你的类型码：${typeCode}</div>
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

      <div class="result-box">
        <strong>维度分析：</strong><br />
        ${axisSummary.join("<br />")}
      </div>

      <div class="button-group">
        <button class="primary" onclick="copyShareText()">复制分享文案</button>
        <button class="secondary" onclick="restartQuiz()">重新测试</button>
      </div>

      <div class="footer-note">友情提示：这是一个 MBTI 式结构 + 戏谑原型映射的小测试，结果仅供娱乐，不构成职业建议、婚恋建议或湾区购房建议。</div>
    </div>
  `;
}

function copyShareText() {
  const sorted = getSortedArchetypes();
  const top = sorted[0];
  const typeCode = getTypeCode();

  const text = `我测出来是【${top.title}】（类型码：${typeCode}）\n${top.desc}\n来测测你在硅谷是哪种人设：${window.location.href}`;

  navigator.clipboard.writeText(text)
    .then(() => alert("分享文案已复制"))
    .catch(() => alert("复制失败，请手动复制链接"));
}

function restartQuiz() {
  resetScores();
  currentIndex = -1;
  renderStart();
}

renderStart();
