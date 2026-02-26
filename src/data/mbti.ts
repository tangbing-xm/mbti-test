export type Trait = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export type Dimension = "EI" | "SN" | "TF" | "JP";

export type MbtiType =
  | "INTJ"
  | "INTP"
  | "ENTJ"
  | "ENTP"
  | "INFJ"
  | "INFP"
  | "ENFJ"
  | "ENFP"
  | "ISTJ"
  | "ISFJ"
  | "ESTJ"
  | "ESFJ"
  | "ISTP"
  | "ISFP"
  | "ESTP"
  | "ESFP";

export interface MbtiOption {
  text: string;
  trait: Trait;
}

export interface MbtiQuestion {
  id: number;
  dimension: Dimension;
  question: string;
  options: [MbtiOption, MbtiOption];
}

export interface MbtiProfile {
  title: string;
  tagline: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  famousPeople: string[];
  growthTip: string;
}

export const dimensionText: Record<Dimension, string> = {
  EI: "精力来源（E 外向 / I 内向）",
  SN: "信息处理（S 实感 / N 直觉）",
  TF: "决策方式（T 思考 / F 情感）",
  JP: "生活方式（J 判断 / P 感知）",
};

export const mbtiQuestions: MbtiQuestion[] = [
  {
    id: 1,
    dimension: "EI",
    question: "在陌生聚会中，你通常会：",
    options: [
      { text: "主动认识很多人，越聊越有精神", trait: "E" },
      { text: "先观察环境，和熟悉的人慢慢聊", trait: "I" },
    ],
  },
  {
    id: 2,
    dimension: "EI",
    question: "周末充电方式更接近：",
    options: [
      { text: "约朋友出门活动，享受热闹", trait: "E" },
      { text: "独处休息，做自己喜欢的事", trait: "I" },
    ],
  },
  {
    id: 3,
    dimension: "EI",
    question: "在团队讨论时，你更常：",
    options: [
      { text: "边说边想，通过交流理清思路", trait: "E" },
      { text: "先在心里想清楚，再有条理表达", trait: "I" },
    ],
  },
  {
    id: 4,
    dimension: "EI",
    question: "认识新朋友时，你通常：",
    options: [
      { text: "很自然地打开话题并延续互动", trait: "E" },
      { text: "需要时间熟悉后才会逐渐敞开", trait: "I" },
    ],
  },
  {
    id: 5,
    dimension: "EI",
    question: "连续社交一天后，你会：",
    options: [
      { text: "仍然兴奋，愿意继续安排活动", trait: "E" },
      { text: "感觉消耗，需要安静独处恢复", trait: "I" },
    ],
  },
  {
    id: 6,
    dimension: "SN",
    question: "做计划时，你更关注：",
    options: [
      { text: "现实细节与可执行步骤", trait: "S" },
      { text: "未来可能性与整体方向", trait: "N" },
    ],
  },
  {
    id: 7,
    dimension: "SN",
    question: "学习新内容时，你倾向于：",
    options: [
      { text: "先掌握具体方法，再逐步熟练", trait: "S" },
      { text: "先理解核心原理，再自由延展", trait: "N" },
    ],
  },
  {
    id: 8,
    dimension: "SN",
    question: "阅读报告时，你通常更在意：",
    options: [
      { text: "准确数据、事实和落地结果", trait: "S" },
      { text: "背后趋势、意义和潜在机会", trait: "N" },
    ],
  },
  {
    id: 9,
    dimension: "SN",
    question: "面对问题时，你更可能：",
    options: [
      { text: "参考既有经验，稳妥推进", trait: "S" },
      { text: "尝试新路径，探索更优解", trait: "N" },
    ],
  },
  {
    id: 10,
    dimension: "SN",
    question: "你更像哪一类人？",
    options: [
      { text: "脚踏实地的执行者", trait: "S" },
      { text: "富有想象的探索者", trait: "N" },
    ],
  },
  {
    id: 11,
    dimension: "TF",
    question: "做重要决定时，你更依赖：",
    options: [
      { text: "客观逻辑、标准与利弊分析", trait: "T" },
      { text: "价值取向、感受与人际影响", trait: "F" },
    ],
  },
  {
    id: 12,
    dimension: "TF",
    question: "当同伴出现失误时，你更倾向：",
    options: [
      { text: "直接指出问题并给出改进建议", trait: "T" },
      { text: "先照顾情绪，再沟通改进方式", trait: "F" },
    ],
  },
  {
    id: 13,
    dimension: "TF",
    question: "评估方案优先级时，你更看重：",
    options: [
      { text: "效率、成本与可衡量收益", trait: "T" },
      { text: "长期价值与对人的影响", trait: "F" },
    ],
  },
  {
    id: 14,
    dimension: "TF",
    question: "在争论中，你通常会：",
    options: [
      { text: "追求观点清晰和结论正确", trait: "T" },
      { text: "努力让沟通不伤害彼此关系", trait: "F" },
    ],
  },
  {
    id: 15,
    dimension: "TF",
    question: "你希望别人更多评价你：",
    options: [
      { text: "理性、专业、判断准确", trait: "T" },
      { text: "温暖、体贴、善解人意", trait: "F" },
    ],
  },
  {
    id: 16,
    dimension: "JP",
    question: "面对日程安排时，你更喜欢：",
    options: [
      { text: "提前规划好时间与步骤", trait: "J" },
      { text: "保留弹性，按状态灵活调整", trait: "P" },
    ],
  },
  {
    id: 17,
    dimension: "JP",
    question: "面对截止日期，你通常会：",
    options: [
      { text: "尽早完成，避免临时压力", trait: "J" },
      { text: "靠近截止前集中冲刺完成", trait: "P" },
    ],
  },
  {
    id: 18,
    dimension: "JP",
    question: "你的工作台/文件管理更像：",
    options: [
      { text: "分类清晰、结构固定", trait: "J" },
      { text: "随手记录、动态整理", trait: "P" },
    ],
  },
  {
    id: 19,
    dimension: "JP",
    question: "旅行方式你更偏向：",
    options: [
      { text: "提前做攻略，行程有序", trait: "J" },
      { text: "走到哪玩到哪，临场决定", trait: "P" },
    ],
  },
  {
    id: 20,
    dimension: "JP",
    question: "你理想的工作节奏是：",
    options: [
      { text: "目标明确、流程稳定可控", trait: "J" },
      { text: "机会开放、可自由尝试新方法", trait: "P" },
    ],
  },
];

export const mbtiProfiles: Record<MbtiType, MbtiProfile> = {
  INTJ: {
    title: "建筑师",
    tagline: "独立而前瞻的战略家",
    description:
      "你擅长从复杂信息中提炼规律，重视长期目标与系统化思考，常在安静中完成高质量产出。",
    strengths: ["战略视野强", "逻辑严密", "自驱力高", "善于独立解决难题"],
    weaknesses: ["不耐低效协作", "情感表达克制", "容易过度苛求", "有时显得距离感强"],
    famousPeople: ["埃隆·马斯克", "克里斯托弗·诺兰", "弗里德里希·尼采"],
    growthTip: "适当表达认可与共情，能让你的高标准更容易被团队接受。",
  },
  INTP: {
    title: "逻辑学家",
    tagline: "好奇而理性的概念探索者",
    description:
      "你热衷理解底层原理，擅长抽象思考与模型搭建，喜欢在自由环境中深挖问题本质。",
    strengths: ["分析能力突出", "创新思维活跃", "学习速度快", "不盲从权威"],
    weaknesses: ["执行稳定性不足", "易陷入过度思考", "不爱流程化事务", "表达过于技术化"],
    famousPeople: ["阿尔伯特·爱因斯坦", "比尔·盖茨", "查尔斯·达尔文"],
    growthTip: "把想法拆成可执行小步骤，你的洞见会更快变成成果。",
  },
  ENTJ: {
    title: "指挥官",
    tagline: "果断高效的目标驱动者",
    description:
      "你善于设定清晰目标并组织资源达成结果，偏好高标准与高效率，常在关键场景扛起推进责任。",
    strengths: ["领导力强", "决策果断", "资源整合能力强", "目标导向明确"],
    weaknesses: ["节奏偏强势", "对低效率容忍度低", "容易忽略情绪细节", "休息边界感不足"],
    famousPeople: ["史蒂夫·乔布斯", "玛格丽特·撒切尔", "拿破仑·波拿巴"],
    growthTip: "在推进结果前先建立共识，能减少阻力并提升持续影响力。",
  },
  ENTP: {
    title: "辩论家",
    tagline: "机智敏捷的创意开拓者",
    description:
      "你思维跳跃、反应快，擅长从不同角度拆解问题并提出新方案，对变化和挑战充满兴趣。",
    strengths: ["点子多且新", "沟通感染力强", "适应变化快", "善于破局"],
    weaknesses: ["容易三分钟热度", "细节跟进不足", "偶尔过度辩论", "抗重复任务能力弱"],
    famousPeople: ["莱昂纳多·达·芬奇", "托马斯·爱迪生", "马克·吐温"],
    growthTip: "建立优先级与复盘机制，让创意持续落地而不是停在灵感。",
  },
  INFJ: {
    title: "提倡者",
    tagline: "洞察深刻的理想主义者",
    description:
      "你敏锐捕捉他人情绪与需求，重视意义感和价值一致性，擅长在复杂关系中寻找长期改善路径。",
    strengths: ["共情能力强", "洞察力深", "价值感明确", "有使命驱动力"],
    weaknesses: ["容易情绪内耗", "对冲突敏感", "标准理想化", "不善主动求助"],
    famousPeople: ["马丁·路德·金", "尼尔森·曼德拉", "泰勒·斯威夫特"],
    growthTip: "给自己设定现实边界，你的善意才能长期稳定输出。",
  },
  INFP: {
    title: "调停者",
    tagline: "真诚温柔的价值守护者",
    description:
      "你重视真实与内在一致，富有想象力与同理心，通常通过创作、文字或深度交流表达自我。",
    strengths: ["同理心强", "创造力丰富", "忠于价值", "善于倾听"],
    weaknesses: ["决策犹豫", "抗压时回避冲突", "执行节奏不稳", "容易过度自责"],
    famousPeople: ["J.R.R. 托尔金", "威廉·莎士比亚", "奥黛丽·赫本"],
    growthTip: "先完成再完美，小步前进会让你的理想更可实现。",
  },
  ENFJ: {
    title: "主人公",
    tagline: "温暖坚定的团队激励者",
    description:
      "你善于看见他人的潜力并推动其成长，沟通感染力强，常在团队中扮演组织者与连接者。",
    strengths: ["沟通协调能力强", "鼓舞他人", "责任感高", "合作意识好"],
    weaknesses: ["容易过度承担", "在意评价", "难以拒绝请求", "忽略自我需求"],
    famousPeople: ["奥普拉·温弗瑞", "巴拉克·奥巴马", "孔子"],
    growthTip: "把“照顾自己”加入日程，才能持续稳定地支持他人。",
  },
  ENFP: {
    title: "竞选者",
    tagline: "热情外向的灵感点燃者",
    description:
      "你充满好奇与生命力，擅长激发氛围、连接资源和发现机会，喜欢把想法变成有趣的体验。",
    strengths: ["热情有感染力", "人际连接快", "创意表达强", "适应力高"],
    weaknesses: ["专注持续性不足", "容易分心", "抗重复事务弱", "规划感偏弱"],
    famousPeople: ["罗宾·威廉姆斯", "沃尔特·迪士尼", "金·凯瑞"],
    growthTip: "用时间块管理关键任务，能让你的热情更稳定地产生结果。",
  },
  ISTJ: {
    title: "物流师",
    tagline: "稳健可靠的秩序执行者",
    description:
      "你重视规则、责任与可预期结果，擅长把复杂目标拆解为清晰流程，并稳定推进到完成。",
    strengths: ["执行力强", "细节严谨", "责任心高", "稳定可靠"],
    weaknesses: ["对变化敏感", "表达偏保守", "创新尝试偏少", "容易给自己过高压力"],
    famousPeople: ["安格拉·默克尔", "乔治·华盛顿", "娜塔莉·波特曼"],
    growthTip: "在稳妥基础上尝试小范围创新，会让你更具竞争力。",
  },
  ISFJ: {
    title: "守卫者",
    tagline: "体贴周到的支持型伙伴",
    description:
      "你细腻务实，关注他人真实需求，常在团队中默默承担关键支持工作，是值得信赖的稳定力量。",
    strengths: ["细致耐心", "服务意识强", "忠诚可靠", "善于维护秩序"],
    weaknesses: ["不善表达需求", "容易过度付出", "回避冲突", "对变化适应较慢"],
    famousPeople: ["母亲特蕾莎", "凯特·米德尔顿", "碧昂丝"],
    growthTip: "学会及时表达边界和需求，能让你的善意被更好地珍惜。",
  },
  ESTJ: {
    title: "总经理",
    tagline: "务实果断的秩序管理者",
    description:
      "你擅长建立规则、分配任务和推进执行，关注效率与结果，能够在复杂事务中快速形成行动框架。",
    strengths: ["组织管理能力强", "判断直接清晰", "执行推进快", "重视承诺与责任"],
    weaknesses: ["包容不同风格较难", "表达可能过于直接", "对不确定性感到不适", "容易忽视情感信号"],
    famousPeople: ["米歇尔·奥巴马", "亨利·福特", "索尼娅·索托马约尔"],
    growthTip: "在规则之外保留弹性空间，团队会更愿意长期跟随你。",
  },
  ESFJ: {
    title: "执政官",
    tagline: "热心负责的关系协调者",
    description:
      "你擅长营造合作氛围，关注群体需求与秩序感，常在组织中承担协调、支持与落地推动角色。",
    strengths: ["合作意识强", "责任心稳定", "沟通友好", "执行细致"],
    weaknesses: ["过度在意他人评价", "拒绝他人较困难", "容易情绪化承担", "创新冒险意愿较低"],
    famousPeople: ["休·杰克曼", "丹尼尔·雷德克里夫", "詹妮弗·加纳"],
    growthTip: "把“取悦所有人”改成“满足关键目标”，会让你更轻松高效。",
  },
  ISTP: {
    title: "鉴赏家",
    tagline: "冷静务实的动手问题解决者",
    description:
      "你偏好通过实践理解世界，面对突发情况反应快、判断准，擅长用最简路径解决实际问题。",
    strengths: ["临场应变强", "动手能力好", "逻辑务实", "独立处理问题"],
    weaknesses: ["长期规划兴趣较低", "情绪表达简短", "对重复规则耐心不足", "偶尔显得疏离"],
    famousPeople: ["迈克尔·乔丹", "汤姆·克鲁斯", "贝尔·格里尔斯"],
    growthTip: "把经验沉淀为方法论，你的个人能力会更容易复制与放大。",
  },
  ISFP: {
    title: "探险家",
    tagline: "温和自由的审美实践者",
    description:
      "你重视真实体验与个人价值，感受细腻、审美突出，常通过作品与行动表达内心世界。",
    strengths: ["审美与创造力强", "同理心好", "适应环境能力强", "做事真诚"],
    weaknesses: ["长期目标不清晰", "抗压时易回避", "不爱被严格约束", "决策速度偏慢"],
    famousPeople: ["迈克尔·杰克逊", "布兰妮·斯皮尔斯", "弗里达·卡罗"],
    growthTip: "把灵感转成固定创作节奏，你的天赋会更持续稳定。",
  },
  ESTP: {
    title: "企业家",
    tagline: "行动迅速的现实机会捕手",
    description:
      "你喜欢直接行动与即时反馈，擅长在不确定场景中把握机会，推动事情快速发生。",
    strengths: ["行动力极强", "临场决断快", "社交反应敏捷", "敢于承担风险"],
    weaknesses: ["耐心不足", "长期规划薄弱", "可能忽略细节后果", "冲动决策风险高"],
    famousPeople: ["欧内斯特·海明威", "麦当娜", "唐纳德·特朗普"],
    growthTip: "在“快”之前加一个复盘步骤，能显著降低试错成本。",
  },
  ESFP: {
    title: "表演者",
    tagline: "乐观真诚的氛围制造者",
    description:
      "你活力充沛、感染力强，擅长把现场气氛带动起来，愿意通过行动和情感连接影响他人。",
    strengths: ["表达与亲和力强", "乐观积极", "适应变化快", "关注当下体验"],
    weaknesses: ["抗枯燥任务能力弱", "规划连续性不足", "容易被外界影响", "财务与节奏管理需加强"],
    famousPeople: ["艾尔顿·约翰", "阿黛尔", "玛丽莲·梦露"],
    growthTip: "为热情建立结构化习惯，你的影响力会更可持续。",
  },
};

const mbtiTypeSet = new Set<MbtiType>(Object.keys(mbtiProfiles) as MbtiType[]);

export function isMbtiType(value: string): value is MbtiType {
  return mbtiTypeSet.has(value as MbtiType);
}

export function calculateMbtiType(answers: Trait[]): MbtiType {
  const score: Record<Trait, number> = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };

  answers.forEach((trait) => {
    score[trait] += 1;
  });

  const type = `${score.E >= score.I ? "E" : "I"}${score.S >= score.N ? "S" : "N"}${score.T >= score.F ? "T" : "F"}${score.J >= score.P ? "J" : "P"}`;
  return type as MbtiType;
}

export function getMbtiProfile(type: string): MbtiProfile | null {
  const normalizedType = type.trim().toUpperCase();
  if (!isMbtiType(normalizedType)) {
    return null;
  }

  return mbtiProfiles[normalizedType];
}
