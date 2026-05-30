// ============================================================
// 心理特质问答测试 — 完整交互逻辑 (v2.0 升级版 💫)
// ============================================================

// ---------- 维度定义 ----------
const DIMENSIONS = {
  EI: { left: 'E', right: 'I', name: '外倾 / 内倾' },
  SN: { left: 'S', right: 'N', name: '实感 / 直觉' },
  TF: { left: 'T', right: 'F', name: '理性 / 情感' },
  JP: { left: 'J', right: 'P', name: '判断 / 认知' },
};

// ---------- 十六型人格色彩分组 ----------
const TEMPERAMENTS = {
  NT: { name: '分析家', colors: ['#6C5CE7','#A29BFE'], glow: 'rgba(108,92,231,0.3)', symbol: '🧠' },
  NF: { name: '外交家', colors: ['#00CEC9','#81ECEC'], glow: 'rgba(0,206,201,0.3)', symbol: '💫' },
  SJ: { name: '守护者', colors: ['#00B894','#55EFC4'], glow: 'rgba(0,184,148,0.3)', symbol: '⭐' },
  SP: { name: '探索家', colors: ['#FDAA5E','#FDCB6E'], glow: 'rgba(253,170,94,0.3)', symbol: '🔥' },
};

// ---------- 十六型人格完整档案 ----------
const MBTI_INFO = {
  ENFJ: {
    emoji: '🦁',
    description: '你是天生的领导者，拥有非凡的感召力。你能敏锐地察觉他人的潜力，并热情地帮助他们成长。你温暖而有力量，总是能在人群中点燃希望的火花。',
    careers: ['人力资源总监', '培训与发展经理', '心理咨询师', '教育工作者', '公共关系专家'],
    traits: ['有魅力', '有同理心', '有远见', '有组织力', '感染他人'],
    strengths: ['出色的沟通能力', '善于激励他人', '强烈的责任感', '敏锐的洞察力'],
    weaknesses: ['过于理想主义', '容易过度付出', '对批评敏感', '难以拒绝他人'],
  },
  ENFP: {
    emoji: '🦋',
    description: '你像一颗永远发光的星星，充满创意和活力。你善于发现生活中的各种可能性，能用热情感染身边的每一个人。自由对你而言就像空气一样重要。',
    careers: ['创意总监', '品牌策划', '心理咨询师', '记者', '艺术治疗师'],
    traits: ['充满创意', '热情洋溢', '好奇心强', '善于社交', '灵活变通'],
    strengths: ['丰富的想象力', '出色的洞察力', '真诚的共情力', '强大的适应力'],
    weaknesses: ['容易分心', '执行力不足', '过度情绪化', '难以坚持计划'],
  },
  ENTJ: {
    emoji: '🦅',
    description: '你是天生的指挥官，果断、高效、充满自信。你擅长制定长远策略，并带领团队一步一步实现宏大目标。效率就是你的人生信条。',
    careers: ['企业高管', '管理顾问', '项目经理', '投资分析师', '律所合伙人'],
    traits: ['果断自信', '善于规划', '领导力强', '战略思维', '高效执行'],
    strengths: ['卓越的领导才能', '出色的战略眼光', '强大的执行力', '清晰的表达能力'],
    weaknesses: ['过于强势', '缺乏耐心', '忽略他人感受', '难以认输'],
  },
  ENTP: {
    emoji: '🦊',
    description: '你聪慧机智，是公认的辩论高手。你热衷于挑战传统观念，享受激烈的智力交锋。对你来说，没有什么比碰撞出新想法更令人兴奋的事了。',
    careers: ['创业CEO', '产品经理', '律师', '技术架构师', '管理咨询师'],
    traits: ['机智聪慧', '创新思维', '能言善辩', '知识面广', '灵活多变'],
    strengths: ['快速学习能力', '创造性解决问题', '强大的逻辑思维', '随机应变'],
    weaknesses: ['容易厌倦', '过于好辩', '执行力欠佳', '忽略细节'],
  },
  ESFJ: {
    emoji: '🐶',
    description: '你是最温暖可靠的朋友，总是热心周到地关心每个人的需求。你注重和谐的关系，乐于为他人服务，是团队中不可或缺的粘合剂。',
    careers: ['客户关系经理', '护士', '教师', '社会工作者', '活动策划师'],
    traits: ['热心周到', '责任心强', '善于合作', '注重传统', '务实可靠'],
    strengths: ['优秀的社交能力', '强烈的责任感', '关注细节', '乐于助人'],
    weaknesses: ['过度在意他人看法', '难以接受变化', '容易过度付出', '忽略自己需求'],
  },
  ESFP: {
    emoji: '🎭',
    description: '你是活力四射的表演者，天生就属于舞台中央。你热爱生活、享受当下，总能用你的热情和幽默给周围的人带来无尽的欢乐。',
    careers: ['演员', '活动策划', '培训师', '旅游导游', '儿童教育者'],
    traits: ['活力四射', '热爱生活', '幽默风趣', '善于社交', '即兴应变'],
    strengths: ['感染力强', '出色的社交技巧', '乐观积极', '动手能力强'],
    weaknesses: ['缺乏长远规划', '容易冲动', '回避冲突', '容易分心'],
  },
  ESTJ: {
    emoji: '🛡️',
    description: '你是务实可靠的管理者，注重秩序和效率。你坚守原则、信守承诺，是团队中最值得信赖的中坚力量。世界因你的存在而井井有条。',
    careers: ['运营总监', '项目经理', '公务员', '审计师', '军官'],
    traits: ['务实可靠', '条理清晰', '执行力强', '责任心重', '坚守原则'],
    strengths: ['出色的组织能力', '强大的执行力', '诚实守信', '决断力强'],
    weaknesses: ['过于固执', '缺乏灵活性', '不擅变通', '对他人要求过高'],
  },
  ESTP: {
    emoji: '🏍️',
    description: '你是勇敢果断的行动派，天生就属于冒险和挑战。你善于随机应变，总能抓住最佳时机果断出击。没有什么困难能挡得住你的脚步。',
    careers: ['创业者', '销售总监', '运动员', '飞行员', '消防员'],
    traits: ['勇敢果断', '行动力强', '善于交际', '随机应变', '冒险精神'],
    strengths: ['快速决策能力', '强大的适应力', '出色的谈判技巧', '危机处理能力'],
    weaknesses: ['缺乏耐心', '冒险过度', '不喜约束', '忽略长期规划'],
  },
  INFJ: {
    emoji: '🦢',
    description: '你是深思远虑的倡导者，拥有罕见而深刻的洞察力。你心中怀揣着对世界的美好理想，并愿意为之默默付出。你的存在本身就是一种温柔的力量。',
    careers: ['心理咨询师', '作家', '教育顾问', '人力资源总监', '社会研究员'],
    traits: ['洞察力强', '理想主义', '深思远虑', '有创造力', '有同理心'],
    strengths: ['深刻的洞察力', '强烈的理想主义', '优秀的写作能力', '耐心倾听'],
    weaknesses: ['过于完美主义', '容易疲惫', '过于敏感', '难以被理解'],
  },
  INFP: {
    emoji: '🦌',
    description: '你是安静而富有诗意的调停者，内心世界丰富多彩。你忠诚于自己的价值观，富有创造力和同情心。你用自己的方式让这个世界变得更温柔。',
    careers: ['作家', '平面设计师', '心理咨询师', '翻译', '非营利组织工作者'],
    traits: ['理想主义', '富有创意', '忠诚善良', '敏感细腻', '追求意义'],
    strengths: ['丰富的内心世界', '强大的创造力', '真诚的同理心', '坚定的价值观'],
    weaknesses: ['过于理想化', '容易沮丧', '回避冲突', '实际执行困难'],
  },
  INTJ: {
    emoji: '🦉',
    description: '你是独立理性的建筑师，拥有深邃的战略思维。你善于从全局出发进行长远规划，并一步一步构建出完美的系统。你就是自己人生的总设计师。',
    careers: ['数据分析师', '软件架构师', '金融分析师', '科研人员', '战略顾问'],
    traits: ['独立理性', '长远规划', '自信果断', '追求卓越', '善于分析'],
    strengths: ['强大的分析能力', '深度的战略思维', '高度自律', '独立决断'],
    weaknesses: ['过于挑剔', '不善社交', '完美主义', '情感表达困难'],
  },
  INTP: {
    emoji: '🤖',
    description: '你是严谨冷静的逻辑学家，对知识和理论有着近乎痴迷的追求。你喜欢解构一切复杂问题，享受思维在抽象世界中自由翱翔的感觉。',
    careers: ['软件工程师', '数据科学家', '大学教授', '研究科学家', '系统分析师'],
    traits: ['逻辑严密', '好奇心强', '独立思考', '知识渊博', '善于分析'],
    strengths: ['出色的逻辑思维', '强大的分析推理', '持续学习能力', '创新思维'],
    weaknesses: ['社交回避', '执行力差', '过于理论化', '难以做决定'],
  },
  ISFJ: {
    emoji: '🐰',
    description: '你是温暖细心的守护者，像春风一样温柔地照顾着身边的人。你重视责任和传统，总是默默付出从不张扬。有你陪伴的日子格外安心。',
    careers: ['护士', '小学教师', '行政主管', '图书管理员', '社会工作者'],
    traits: ['温暖细心', '责任心强', '忠诚可靠', '注意细节', '善解人意'],
    strengths: ['强大的责任心', '注重细节', '无私的奉献精神', '优秀的观察力'],
    weaknesses: ['过于自我牺牲', '难以拒绝', '抗拒变化', '忽略自己需求'],
  },
  ISFP: {
    emoji: '🎨',
    description: '你是敏感而富有艺术气息的探险家，用独特的方式感受和表达世界的美。你的内心丰富细腻，总能在平凡的事物中发现不平凡的诗意。',
    careers: ['插画师', '室内设计师', '摄影师', '音乐治疗师', '园艺设计师'],
    traits: ['敏感细腻', '有艺术天赋', '温柔友善', '崇尚自由', '善于观察'],
    strengths: ['丰富的艺术感知', '细腻的情感', '强大的审美力', '灵活的适应力'],
    weaknesses: ['过于害羞', '缺乏规划', '容易受伤', '不善表达'],
  },
  ISTJ: {
    emoji: '🐢',
    description: '你是沉稳可靠的检查员，做事严谨认真、一丝不苟。你信守承诺、脚踏实地，是大家最值得信赖的坚实后盾。你让世界运转得井井有条。',
    careers: ['会计师', '审计师', '法官', '军事指挥官', '数据分析师'],
    traits: ['沉稳可靠', '严谨负责', '条理清晰', '忠诚守信', '脚踏实地'],
    strengths: ['强大的责任心', '出色的执行力', '严谨细致', '高度可靠'],
    weaknesses: ['过于刻板', '难以适应变化', '不善变通', '情感内敛'],
  },
  ISTP: {
    emoji: '🔧',
    description: '你是灵巧冷静的手艺人，拥有让一切精密运转的魔法之手。你喜欢独立探索事物的原理，享受动手解决问题带来的成就感。',
    careers: ['工程师', '飞行员', '外科医生', '赛车手', '产品设计师'],
    traits: ['冷静理性', '动手能力强', '独立自主', '善于观察', '灵活应变'],
    strengths: ['出色的动手能力', '冷静的危机处理', '快速学习技能', '强大的逻辑'],
    weaknesses: ['过于独来独往', '缺乏表达', '容易厌倦', '不喜规则约束'],
  },
};

// 50 道题目，每纬度 12-13 题，确保结果精准可靠
const QUESTIONS = [
  // ===== 外倾 / 内倾 (EI) — 13 题 =====
  // E 侧 (7 题)
  { dim: 'EI', side: 'E', text: '在聚会或社交活动中，你更喜欢主动与陌生人交谈。' },
  { dim: 'EI', side: 'E', text: '你更倾向于在做决定前先与别人讨论自己的想法。' },
  { dim: 'EI', side: 'E', text: '你的朋友圈很广，喜欢结识不同类型的人。' },
  { dim: 'EI', side: 'E', text: '在团队中，你通常是主动发言和带动气氛的那个人。' },
  { dim: 'EI', side: 'E', text: '你享受成为众人关注的焦点，并不觉得有压力。' },
  { dim: 'EI', side: 'E', text: '周末你更倾向于和朋友外出活动，而不是在家休息。' },
  { dim: 'EI', side: 'E', text: '你通常想到什么就会说出来，不喜欢憋在心里。' },
  // I 侧 (6 题)
  { dim: 'EI', side: 'I', text: '独处时你更能恢复精力，社交活动会让你感到疲惫。' },
  { dim: 'EI', side: 'I', text: '你更喜欢安静的环境，不太喜欢成为众人关注的焦点。' },
  { dim: 'EI', side: 'I', text: '你更倾向于在发言前先深思熟虑，而不是即兴表达。' },
  { dim: 'EI', side: 'I', text: '相比大型聚会，你更喜欢一对一的深入交谈。' },
  { dim: 'EI', side: 'I', text: '在热闹的场合中，你常常感到需要安静一会儿来调整。' },
  { dim: 'EI', side: 'I', text: '你倾向于保留自己的观点，除非有人直接询问你的想法。' },

  // ===== 实感 / 直觉 (SN) — 12 题 =====
  // S 侧 (6 题)
  { dim: 'SN', side: 'S', text: '你更关注具体的事实和细节，而不是抽象的理论。' },
  { dim: 'SN', side: 'S', text: '在做事情时，你更相信过去的经验和实际证据。' },
  { dim: 'SN', side: 'S', text: '你更喜欢有明确步骤和具体指导的工作方式。' },
  { dim: 'SN', side: 'S', text: '你更容易记住实际发生过的事情，而不是想象中的概念。' },
  { dim: 'SN', side: 'S', text: '你倾向于脚踏实地地做事，而不是天马行空地构想。' },
  { dim: 'SN', side: 'S', text: '读文章或看电影时，你更关注具体的细节而非隐喻和象征。' },
  // N 侧 (6 题)
  { dim: 'SN', side: 'N', text: '你经常被新的可能性和新奇的想法所吸引。' },
  { dim: 'SN', side: 'N', text: '你更喜欢思考未来的可能性，而不是沉浸在过去。' },
  { dim: 'SN', side: 'N', text: '你经常沉浸在想象和联想之中，忽略周围正在发生的事。' },
  { dim: 'SN', side: 'N', text: '你更喜欢探索事物的深层含义和内在规律。' },
  { dim: 'SN', side: 'N', text: '做事情时你相信直觉，即使没有充分的证据支持。' },
  { dim: 'SN', side: 'N', text: '你更喜欢讨论宏观概念和理论框架，而非具体细节。' },

  // ===== 理性 / 情感 (TF) — 13 题 =====
  // T 侧 (7 题)
  { dim: 'TF', side: 'T', text: '做决定时，你更依赖逻辑分析而非个人感受。' },
  { dim: 'TF', side: 'T', text: '你更看重事情是否公平和合理，而非是否让人舒服。' },
  { dim: 'TF', side: 'T', text: '在争论中，你更关注谁是对的，而不是谁更难受。' },
  { dim: 'TF', side: 'T', text: '你认为客观事实比人情世故更重要。' },
  { dim: 'TF', side: 'T', text: '当别人向你倾诉烦恼时，你更倾向于帮他们分析问题而非安慰情绪。' },
  { dim: 'TF', side: 'T', text: '你能冷静地做出艰难决策，即使这个决定会让某些人不高兴。' },
  { dim: 'TF', side: 'T', text: '你倾向于认为规则和原则应该一视同仁，不应因人而异。' },
  // F 侧 (6 题)
  { dim: 'TF', side: 'F', text: '在做决定时，你很在意他人的感受和需求。' },
  { dim: 'TF', side: 'F', text: '你很容易察觉到他人的情绪变化并受到影响。' },
  { dim: 'TF', side: 'F', text: '你宁愿自己受委屈也不愿意伤害别人的感情。' },
  { dim: 'TF', side: 'F', text: '看到他人遭受不公时，你会比当事人还要感到愤怒或难过。' },
  { dim: 'TF', side: 'F', text: '在团队合作中，你更关注团队氛围是否和谐融洽。' },
  { dim: 'TF', side: 'F', text: '你经常因为别人的故事或经历而感动落泪。' },

  // ===== 判断 / 认知 (JP) — 12 题 =====
  // J 侧 (6 题)
  { dim: 'JP', side: 'J', text: '你更喜欢提前制定详细的计划并按计划行事。' },
  { dim: 'JP', side: 'J', text: '任务还未完成时你会感到不安，喜欢尽快了结。' },
  { dim: 'JP', side: 'J', text: '你的生活和工作空间通常保持整洁有序。' },
  { dim: 'JP', side: 'J', text: '你倾向于把事情列出清单并按优先级逐一完成。' },
  { dim: 'JP', side: 'J', text: '如果你制定的计划被打乱，你会感到很不舒服。' },
  { dim: 'JP', side: 'J', text: '在做重要决定时，你希望尽快做出选择，而不是犹豫不决。' },
  // P 侧 (6 题)
  { dim: 'JP', side: 'P', text: '你更喜欢保持灵活性，随时根据情况调整安排。' },
  { dim: 'JP', side: 'P', text: '你更喜欢探索各种可能性，而不是过早做出决定。' },
  { dim: 'JP', side: 'P', text: '你享受突发状况带来的挑战和新鲜感。' },
  { dim: 'JP', side: 'P', text: '你往往在截止日期前最后时刻效率最高。' },
  { dim: 'JP', side: 'P', text: '你认为计划赶不上变化，所以不喜欢提前安排得太死。' },
  { dim: 'JP', side: 'P', text: '你的桌面或随身物品经常显得有些凌乱，但你心中有数。' },
];

// ---------- 状态 ----------
let state = {
  currentIndex: 0,
  answers: new Array(QUESTIONS.length).fill(null),
  scores: { EI: 0, SN: 0, TF: 0, JP: 0 },
  result: '',
};

// ---------- DOM 引用 ----------
const $ = (id) => document.getElementById(id);
const screens = {
  welcome: $('welcome-screen'),
  quiz: $('quiz-screen'),
  result: $('result-screen'),
};
const quizUI = {
  number: $('question-number'),
  total: $('total-questions'),
  progress: $('progress-fill'),
  dimTag: $('dimension-tag'),
  text: $('question-text'),
  options: $('options-area'),
  prev: $('prev-btn'),
  next: $('next-btn'),
};
const resultUI = {
  icon: $('result-icon'),
  title: $('result-title'),
  type: $('result-type'),
  desc: $('result-description'),
  chart: $('result-chart'),
  avatar: $('result-avatar'),
  careers: $('result-careers'),
  traitsArea: $('result-traits'),
  strengthsArea: $('result-strengths'),
  weaknessesArea: $('result-weaknesses'),
};

// ---------- 工具函数 ----------
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
  const content = screens[name].querySelector(
    name === 'quiz' ? '.question-area' :
    name === 'result' ? '.result-content' : '.welcome-content'
  );
  if (content) {
    content.style.animation = 'none';
    void content.offsetHeight;
    content.style.animation = '';
  }
}

function getDimLabel(dim) {
  const d = DIMENSIONS[dim];
  return `${d.left} / ${d.right}`;
}

function getTemperament(type) {
  const lastTwo = type.slice(-2);
  return TEMPERAMENTS[lastTwo] || TEMPERAMENTS.NF;
}

// ---------- 🎨 SVG 人物头像生成器 ----------
function generateAvatarSVG(type) {
  const info = MBTI_INFO[type];
  if (!info) return '';
  const temp = getTemperament(type);
  const [c1, c2] = temp.colors;
  const symbol = info.emoji || '🧠';

  // 根据类型生成不同的表情
  let eyes, mouth;
  if (type.includes('N')) { eyes = 'M38,38 Q40,35 42,38 M58,38 Q60,35 62,38'; mouth = 'M44,56 Q50,62 56,56'; }
  else if (type.includes('T')) { eyes = 'M36,37 L44,41 M56,37 L64,41'; mouth = 'M44,54 L56,54'; }
  else if (type.includes('F')) { eyes = 'M38,36 Q40,40 42,36 M58,36 Q60,40 62,36'; mouth = 'M46,58 Q50,54 54,58'; }
  else { eyes = 'M38,37 Q40,39 42,37 M58,37 Q60,39 62,37'; mouth = 'M45,55 Q50,51 55,55'; }

  // 根据具体类型微调表情
  if (type === 'ENFP' || type === 'ESFP') { eyes = 'M36,35 Q40,33 44,35 M56,35 Q60,33 64,35'; mouth = 'M44,60 Q50,66 56,60'; }
  if (type === 'INFJ' || type === 'INFP') { mouth = 'M46,56 Q50,52 54,56'; }
  if (type === 'INTJ' || type === 'ENTJ') { eyes = 'M36,36 L44,40 M56,36 L64,40'; mouth = 'M44,52 L56,52'; }

  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bg-${type}" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stop-color="${c1}" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="${c2}" stop-opacity="0.7"/>
      </radialGradient>
      <filter id="glow-${type}">
        <feGaussianBlur stdDeviation="2" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <circle cx="50" cy="50" r="48" fill="url(#bg-${type})" stroke="${c1}" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
    <g transform="translate(0,-4)">
      <circle cx="50" cy="30" r="14" fill="rgba(255,255,255,0.2)"/>
      <ellipse cx="50" cy="44" rx="18" ry="12" fill="rgba(255,255,255,0.85)"/>
      <path d="${eyes}" stroke="#333" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="${mouth}" stroke="#333" stroke-width="2" stroke-linecap="round" fill="none"/>
    </g>
    <rect x="25" y="85" width="50" height="12" rx="6" fill="rgba(0,0,0,0.15)"/>
    <text x="50" y="94" text-anchor="middle" font-size="8" font-weight="700" fill="white" letter-spacing="1.5">${type}</text>
    <text x="50" y="18" text-anchor="middle" font-size="12" filter="url(#glow-${type})">${symbol}</text>
  </svg>`;
}

// ---------- 渲染题目 ----------
function renderQuestion() {
  const idx = state.currentIndex;
  const q = QUESTIONS[idx];
  const answered = state.answers[idx] !== null;

  quizUI.number.textContent = idx + 1;
  quizUI.total.textContent = QUESTIONS.length;
  quizUI.progress.style.width = `${((idx) / QUESTIONS.length) * 100}%`;
  quizUI.dimTag.textContent = getDimLabel(q.dim) + ' 维度';
  quizUI.text.textContent = q.text;

  const dim = DIMENSIONS[q.dim];
  const options = [
    { value: q.side, label: '同意', letter: 'A', emoji: '👍' },
    { value: 'neutral', label: '中立', letter: 'B', emoji: '🤔' },
    { value: q.side === dim.left ? dim.right : dim.left, label: '不同意', letter: 'C', emoji: '👎' },
  ];

  quizUI.options.innerHTML = '';
  options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.dataset.value = opt.value;
    if (state.answers[idx] === opt.value) btn.classList.add('selected');
    btn.innerHTML = `
      <span class="option-emoji">${opt.emoji}</span>
      <span class="option-letter">${opt.letter}</span>
      <span>${opt.label}</span>
      <span class="option-indicator"></span>
    `;
    btn.addEventListener('click', () => selectOption(opt.value));
    quizUI.options.appendChild(btn);
  });

  quizUI.prev.disabled = idx === 0;
  quizUI.next.disabled = !answered;

  if (idx === QUESTIONS.length - 1) {
    quizUI.next.textContent = answered ? '🎉 查看结果 \u2192' : '下一题 \u2192';
  } else {
    quizUI.next.textContent = '下一题 \u2192';
  }
}

// ---------- 选择选项 ----------
function selectOption(value) {
  const idx = state.currentIndex;
  state.answers[idx] = value;

  const btns = quizUI.options.querySelectorAll('.option-btn');
  btns.forEach(btn => btn.classList.remove('selected'));
  btns.forEach(btn => {
    if (btn.dataset.value === value) btn.classList.add('selected');
  });

  quizUI.next.disabled = false;

  clearTimeout(window._autoAdvanceTimer);
  window._autoAdvanceTimer = setTimeout(() => {
    nextQuestion();
  }, 500);
}

// ---------- 导航 ----------
function nextQuestion() {
  clearTimeout(window._autoAdvanceTimer);
  const idx = state.currentIndex;
  if (idx === QUESTIONS.length - 1) {
    calculateResult();
    return;
  }
  state.currentIndex++;
  renderQuestion();
}

function prevQuestion() {
  clearTimeout(window._autoAdvanceTimer);
  if (state.currentIndex === 0) return;
  state.currentIndex--;
  renderQuestion();
}

// ---------- 计算结果 ----------
function calculateResult() {
  state.scores = { EI: 0, SN: 0, TF: 0, JP: 0 };
  const dimCount = { EI: 0, SN: 0, TF: 0, JP: 0 };

  QUESTIONS.forEach((q, i) => {
    const ans = state.answers[i];
    if (!ans || ans === 'neutral') return;
    dimCount[q.dim]++;
    state.scores[q.dim] += (ans === q.side ? 1 : -1);
  });

  function calcPercent(dim) {
    const raw = state.scores[dim];
    const max = dimCount[dim];
    if (max === 0) return 50;
    const pct = ((raw / max) * 50) + 50;
    return Math.max(0, Math.min(100, pct));
  }

  const pctEI = calcPercent('EI');
  const pctSN = calcPercent('SN');
  const pctTF = calcPercent('TF');
  const pctJP = calcPercent('JP');

  const E = pctEI >= 50;
  const S = pctSN >= 50;
  const T = pctTF >= 50;
  const J = pctJP >= 50;

  const type = `${E ? 'E' : 'I'}${S ? 'S' : 'N'}${T ? 'T' : 'F'}${J ? 'J' : 'P'}`;
  state.result = type;

  showScreen('result');

  const info = MBTI_INFO[type];
  const personality = info || MBTI_INFO.ENFP;
  const temp = getTemperament(type);

  // 头像
  if (resultUI.avatar) {
    resultUI.avatar.innerHTML = generateAvatarSVG(type);
  }

  resultUI.type.textContent = type;
  resultUI.title.textContent = `${temp.symbol} ${type} — ${temp.name}`;
  resultUI.icon.textContent = personality.emoji || '🧠';

  // 性格描述
  resultUI.desc.textContent = personality.description;

  // 职业建议
  if (resultUI.careers && personality.careers) {
    resultUI.careers.innerHTML = personality.careers.map(c =>
      `<span class="career-tag">${c}</span>`
    ).join('');
  }

  // 特质
  if (resultUI.traitsArea && personality.traits) {
    resultUI.traitsArea.innerHTML = personality.traits.map(t =>
      `<span class="trait-tag">✨ ${t}</span>`
    ).join('');
  }

  // 优势
  if (resultUI.strengthsArea && personality.strengths) {
    resultUI.strengthsArea.innerHTML = personality.strengths.map(s =>
      `<span class="attr-tag strength">💪 ${s}</span>`
    ).join('');
  }

  // 劣势
  if (resultUI.weaknessesArea && personality.weaknesses) {
    resultUI.weaknessesArea.innerHTML = personality.weaknesses.map(w =>
      `<span class="attr-tag weakness">${w}</span>`
    ).join('');
  }

  // 进度条
  const bars = resultUI.chart.querySelectorAll('.dimension-bar');
  const pcts = { EI: pctEI, SN: pctSN, TF: pctTF, JP: pctJP };
  const dimKeys = ['EI', 'SN', 'TF', 'JP'];
  bars.forEach((bar, i) => {
    const dim = dimKeys[i];
    const pct = pcts[dim];
    const fill = bar.querySelector('.bar-fill');
    const labels = bar.querySelectorAll('.dim-label span');
    const dimInfo = DIMENSIONS[dim];
    labels[0].textContent = dimInfo.left;
    labels[1].textContent = dimInfo.right;
    setTimeout(() => {
      fill.style.width = `${pct}%`;
    }, 100 * (i + 1));
  });

  quizUI.progress.style.width = '100%';
}

// ---------- 重新开始 ----------
function resetQuiz() {
  state = {
    currentIndex: 0,
    answers: new Array(QUESTIONS.length).fill(null),
    scores: { EI: 0, SN: 0, TF: 0, JP: 0 },
    result: '',
  };
  showScreen('welcome');
}

// ---------- 事件绑定 ----------
$('start-btn').addEventListener('click', () => {
  showScreen('quiz');
  renderQuestion();
});

quizUI.prev.addEventListener('click', prevQuestion);
quizUI.next.addEventListener('click', nextQuestion);
$('restart-btn').addEventListener('click', resetQuiz);

// 键盘支持
document.addEventListener('keydown', (e) => {
  if (screens.quiz.classList.contains('active')) {
    if (e.key === 'ArrowLeft' && !quizUI.prev.disabled) prevQuestion();
    if (e.key === 'ArrowRight' && !quizUI.next.disabled) nextQuestion();
    if (e.key === '1') { const btns = quizUI.options.querySelectorAll('.option-btn'); if (btns[0]) btns[0].click(); }
    if (e.key === '2') { const btns = quizUI.options.querySelectorAll('.option-btn'); if (btns[1]) btns[1].click(); }
    if (e.key === '3') { const btns = quizUI.options.querySelectorAll('.option-btn'); if (btns[2]) btns[2].click(); }
  }
});

// ---------- 初始化 ----------
showScreen('welcome');