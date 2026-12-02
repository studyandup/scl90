/**
 * SCL-90 症状自评量表 · 数据集（可商用拼装版）
 * ============================================================
 * 数据来源与拼装说明（三份拼装）：
 *
 *   1) 题目文本  ← lxdao-official/lx-scale（MIT 协议，可商用）
 *      https://github.com/lxdao-official/lx-scale
 *      questionairies/scl90/zh.ts
 *
 *   2) 因子归属  ← Xavier0316/xinliceshi
 *      https://github.com/Xavier0316/xinliceshi
 *      js/data/scl90-questions.js
 *      （已逐条核对，与官方 9 因子 + 附加项划分完全一致，90 题无遗漏无重复）
 *
 *   3) 中国常模  ← 金华等 1986 年全国 13 地区协作组，n=1388
 *      转引自：中国成人 SCL-90 常模（多篇文献一致引用）
 *      核对来源：PMC3490784 Table 2 / frontiersin fpsyt.2020.524395
 *      另附 2006 年（n=1890）与 2019 年（n=7489）常模作对照
 *
 * ============================================================
 * ⚠️ 重要：这是「筛查工具」，不是「诊断工具」
 *    SCL-90 原文献明确：不宜基于 SCL-90 作出诊断。
 *    任何结果页都必须写明「筛查参考，不构成诊断」。
 * ============================================================
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SCL90 = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ============================================================
   * 一、因子定义（9 个核心因子 + 1 个附加项 = 10 因子）
   * ============================================================ */
  var FACTORS = {
    SOM: {
      code: 'SOM',
      name: '躯体化',
      short: '躯体',
      count: 12,
      desc: '反映主观的身体不适感，包括心血管、胃肠道、呼吸系统的不适，以及头痛、背痛、肌肉酸痛等。'
    },
    OBS: {
      code: 'OBS',
      name: '强迫症状',
      short: '强迫',
      count: 10,
      desc: '反映那些明知没有必要、但又无法摆脱的无意义的思想、冲动和行为。'
    },
    INT: {
      code: 'INT',
      name: '人际关系敏感',
      short: '人际',
      count: 9,
      desc: '反映人际交往中的不自在感与自卑感，尤其在与他人相比较时更突出。'
    },
    DEP: {
      code: 'DEP',
      name: '抑郁',
      short: '抑郁',
      count: 13,
      desc: '以苦闷的情感与心境为代表性症状，还包括生活兴趣减退、动力缺乏、绝望感等。'
    },
    ANX: {
      code: 'ANX',
      name: '焦虑',
      short: '焦虑',
      count: 10,
      desc: '反映那些明显与焦虑症状相联系的体验，包括紧张、心烦、恐惧、惊恐发作等。'
    },
    HOS: {
      code: 'HOS',
      name: '敌对',
      short: '敌对',
      count: 6,
      desc: '从思想、感情及行为三方面来反映敌对表现，包括愤怒、争论、摔物、冲动等。'
    },
    PHO: {
      code: 'PHO',
      name: '恐怖',
      short: '恐怖',
      count: 7,
      desc: '反映传统的恐怖状态或广场恐怖症的内容，恐惧的对象包括出门旅行、空旷场地、人群等。'
    },
    PAR: {
      code: 'PAR',
      name: '偏执',
      short: '偏执',
      count: 6,
      desc: '反映偏执性思维的基本特征，包括投射性思维、猜疑、关系妄想、被动体验等。'
    },
    PSY: {
      code: 'PSY',
      name: '精神病性',
      short: '精神',
      count: 10,
      desc: '反映各式各样的急性症状和行为，包括幻觉、思维播散、被控制感等。'
    },
    ADD: {
      code: 'ADD',
      name: '其他（睡眠饮食）',
      short: '附加',
      count: 7,
      desc: '反映睡眠及饮食情况，共 7 项未归入上述 9 个因子，作为第 10 个因子处理。'
    }
  };

  /* ============================================================
   * 二、因子题号映射（已核对，合计 90 题，无遗漏无重复）
   * ============================================================ */
  var FACTOR_ITEMS = {
    SOM: [1, 4, 12, 27, 40, 42, 48, 49, 52, 53, 56, 58],
    OBS: [3, 9, 10, 28, 38, 45, 46, 51, 55, 65],
    INT: [6, 21, 34, 36, 37, 41, 61, 69, 73],
    DEP: [5, 14, 15, 20, 22, 26, 29, 30, 31, 32, 54, 71, 79],
    ANX: [2, 17, 23, 33, 39, 57, 72, 78, 80, 86],
    HOS: [11, 24, 63, 67, 74, 81],
    PHO: [13, 25, 47, 50, 70, 75, 82],
    PAR: [8, 18, 43, 68, 76, 83],
    PSY: [7, 16, 35, 62, 77, 84, 85, 87, 88, 90],
    ADD: [19, 44, 59, 60, 64, 66, 89]
  };

  /* ============================================================
   * 三、90 道题目（题目文本采用 lx-scale MIT 版）
   * ============================================================ */
  var QUESTIONS = [
    '头痛',
    '神经过敏，心中不踏实',
    '头脑中有不必要的想法或字句盘旋',
    '头昏或昏倒',
    '对异性的兴趣减退',
    '对旁人责备求全',
    '感到别人能控制您的思想',
    '责怪别人制造麻烦',
    '忘记性大',
    '担心自己的衣着整齐和仪表端正',
    '容易烦恼和激动',
    '胸痛',
    '害怕空旷的场所或街道',
    '感到自己的精力下降，活动减慢',
    '想结束自己的生命',
    '听到旁人听不到的声音',
    '发抖',
    '感到大多数人都不可信任',
    '胃口不好',
    '容易哭泣',
    '同异性相处时感到害羞不自在',
    '感到受骗，中了圈套或有人想抓住您',
    '无缘无故地突然感到害怕',
    '自己不能控制地大发脾气',
    '怕单独出门',
    '经常责怪自己',
    '腰痛',
    '感到难以完成任务',
    '感到孤独',
    '感到苦闷',
    '过分担忧',
    '对事物不感兴趣',
    '感到害怕',
    '您的感情容易受到伤害',
    '旁人能知道您的私下想法',
    '感到别人不理解您或不同情您',
    '感到人们对您不友好，不喜欢您',
    '做事必须做得很慢以保证做得正确',
    '心跳得很厉害',
    '恶心或胃部不舒服',
    '感到比不上他人',
    '肌肉酸痛',
    '感到有人在监视您、谈论您',
    '难以入睡',
    '做事必须反复检查',
    '难以作出决定',
    '怕乘电车、公共汽车、地铁或火车',
    '呼吸有困难',
    '一阵阵发冷或发热',
    '因为感到害怕而避开某些东西、场所或活动',
    '脑子变空了',
    '身体的某一部分麻木或刺痛',
    '喉咙有梗塞感',
    '感到前途没有希望',
    '不能集中注意力',
    '感到身体的某一部分软弱无力',
    '感到紧张或心神不定',
    '感到手或脚发重',
    '想到有关死亡的事',
    '吃得太多',
    '当别人看着您或谈论您时感到不自在',
    '有一些不属于您自己的想法',
    '有想打人或伤害他人的冲动',
    '醒得太早',
    '必须反复洗手、点数或触摸某些东西',
    '睡得不稳不深',
    '有想摔坏或破坏东西的冲动',
    '有一些别人没有的想法',
    '感到对别人神经过敏',
    '在商店或电影院等人多的地方感到不自在',
    '感到任何事情都很困难',
    '一阵阵恐惧或惊恐',
    '感到在公共场所吃东西很不舒服',
    '经常与人争论',
    '单独一人时神经很紧张',
    '别人对您的成绩没有做出恰当的评价',
    '即使和别人在一起也感到孤独',
    '感到坐立不安心神不定',
    '感到自己没有什么价值',
    '感到熟悉的东西变成陌生或不象是真的',
    '大叫或摔东西',
    '害怕会在公共场所昏倒',
    '感到别人想占您的便宜',
    '为一些有关性的想法而苦恼',
    '您认为应该因为自己的过错而受到惩罚',
    '感到要很快把事情做完',
    '感到自己的身体有严重问题',
    '从未感到和其他人很亲近',
    '感到有罪恶感',
    '感到自己的脑子有毛病'
  ];

  /* ============================================================
   * 四、选项（1-5 五级计分，国内通行版）
   * ============================================================ */
  var OPTIONS = [
    { value: 1, label: '没有', desc: '自觉并无该项症状' },
    { value: 2, label: '很轻', desc: '自觉有该项症状，但无实际影响' },
    { value: 3, label: '中等', desc: '自觉有该项症状，程度为轻到中度' },
    { value: 4, label: '偏重', desc: '自觉常有该项症状，程度为中到严重' },
    { value: 5, label: '严重', desc: '自觉症状严重，频度和强度都很高' }
  ];

  /* ============================================================
   * 五、中国常模
   *   主常模：金华等 1986（n=1388，全国 13 地区）
   *   对照常模：2006（n=1890）、2019（n=7489）
   *   —— 2019 年研究显示各因子分数逐年上升，用老常模会「低估」
   * ============================================================ */
  var NORMS = {
    norm1986: {
      label: '金华等 1986 全国成人常模',
      n: 1388,
      year: 1986,
      note: '国内沿用最广的常模，已超 30 年，可能低估当前人群水平',
      factors: {
        SOM: { mean: 1.37, sd: 0.48 },
        OBS: { mean: 1.62, sd: 0.58 },
        INT: { mean: 1.65, sd: 0.61 },
        DEP: { mean: 1.50, sd: 0.59 },
        ANX: { mean: 1.39, sd: 0.43 },
        HOS: { mean: 1.46, sd: 0.55 },
        PHO: { mean: 1.23, sd: 0.41 },
        PAR: { mean: 1.43, sd: 0.57 },
        PSY: { mean: 1.29, sd: 0.42 },
        ADD: { mean: 1.45, sd: 0.50 }
      },
      total: { mean: 129.96, sd: 38.76 },
      positiveItems: { mean: 24.92, sd: 18.41 }
    },
    norm2006: {
      label: '童辉杰 2006 全国常模',
      n: 1890,
      year: 2006,
      note: '较新，可作为对照',
      factors: {
        SOM: { mean: 1.42, sd: 0.44 },
        OBS: { mean: 1.66, sd: 0.52 },
        INT: { mean: 1.51, sd: 0.49 }
      }
    },
    norm2019: {
      label: '2019 年常模',
      n: 7489,
      year: 2019,
      note: '样本最大、最新，但仅覆盖 20-45 岁人群',
      factors: {
        SOM: { mean: 1.96, sd: 0.64 },
        OBS: { mean: 2.40, sd: 0.66 },
        INT: { mean: 2.11, sd: 0.69 }
      }
    }
  };

  /* ============================================================
   * 六、划界标准
   * ============================================================ */
  var CUTOFF = {
    // 1-5 计分（国内通行）
    totalScore: 160,        // 总分 > 160
    positiveItems: 43,      // 阳性项目数 > 43
    factorScore: 2,         // 任一因子分 ≥ 2
    // 0-4 计分（另一套口径）
    totalScore04: 70,
    description: '总分超过 160 分，或阳性项目数超过 43 项，或任一因子分超过 2 分，可考虑筛查阳性，建议进一步检查。'
  };

  /* ============================================================
   * 七、严重程度分级
   *   按因子分划分（1-5 计分，最低值为 1，故「正常」区间从 1 起）
   * ============================================================ */
  var SEVERITY = [
    { key: 'normal', min: 1.00, max: 1.99, label: '正常范围', color: '#10b981',
      desc: '该因子得分在正常范围内，未见明显症状。' },
    { key: 'mild', min: 2.00, max: 2.99, label: '轻度', color: '#f59e0b',
      desc: '该因子得分轻度偏高，症状存在但程度较轻，建议关注。' },
    { key: 'moderate', min: 3.00, max: 3.99, label: '中度', color: '#f97316',
      desc: '该因子得分中等偏高，症状较为明显，建议寻求专业评估。' },
    { key: 'severe', min: 4.00, max: 5.00, label: '偏重', color: '#ef4444',
      desc: '该因子得分较高，症状明显且可能影响日常功能，建议尽快寻求专业帮助。' }
  ];

  /* ============================================================
   * 八、计分函数
   * ============================================================ */

  /**
   * 计算全部结果
   * @param {number[]} answers - 长度 90 的数组，值为 1-5
   * @returns {object} 完整结果
   */
  function calculate(answers) {
    if (!Array.isArray(answers) || answers.length !== 90) {
      throw new Error('answers 必须是长度 90 的数组');
    }

    var total = 0;
    var positiveCount = 0;   // 单项分 >= 2 的项目数
    var negativeCount = 0;   // 单项分 = 1 的项目数
    var factorScores = {};

    for (var i = 0; i < 90; i++) {
      var v = answers[i];
      if (typeof v !== 'number' || v < 1 || v > 5) {
        throw new Error('第 ' + (i + 1) + ' 题答案非法：' + v);
      }
      total += v;
      if (v >= 2) positiveCount++;
      else negativeCount++;
    }

    // 各因子分 = 该因子题目得分之和 / 题目数
    Object.keys(FACTOR_ITEMS).forEach(function (code) {
      var items = FACTOR_ITEMS[code];
      var sum = 0;
      items.forEach(function (id) { sum += answers[id - 1]; });
      var score = sum / items.length;
      factorScores[code] = {
        code: code,
        name: FACTORS[code].name,
        sum: sum,
        count: items.length,
        score: Math.round(score * 100) / 100,
        severity: severityOf(score),
        vsNorm: compareNorm(code, score)
      };
    });

    // 总均分 = 总分 / 90
    var gsi = Math.round((total / 90) * 100) / 100;

    // 阳性症状均分 = (总分 - 阴性项目数) / 阳性项目数
    var psi = positiveCount > 0
      ? Math.round(((total - negativeCount) / positiveCount) * 100) / 100
      : 1;

    // 筛查阳性判定
    var positiveScreen = (total > CUTOFF.totalScore) ||
                         (positiveCount > CUTOFF.positiveItems) ||
                         Object.keys(factorScores).some(function (c) {
                           return factorScores[c].score >= CUTOFF.factorScore;
                         });

    // 因子排序（从高到低），取前 3 作为「主要困扰领域」
    var ranked = Object.keys(factorScores)
      .map(function (c) { return factorScores[c]; })
      .sort(function (a, b) { return b.score - a.score; });

    return {
      total: total,
      gsi: gsi,                       // 总均分（Global Severity Index）
      psi: psi,                       // 阳性症状均分
      positiveCount: positiveCount,
      negativeCount: negativeCount,
      factorScores: factorScores,
      ranked: ranked,
      topFactors: ranked.slice(0, 3),
      positiveScreen: positiveScreen,
      cutoffHit: {
        byTotal: total > CUTOFF.totalScore,
        byPositiveItems: positiveCount > CUTOFF.positiveItems,
        byFactor: Object.keys(factorScores).some(function (c) {
          return factorScores[c].score >= CUTOFF.factorScore;
        })
      }
    };
  }

  /** 按因子分取严重程度 */
  function severityOf(score) {
    for (var i = 0; i < SEVERITY.length; i++) {
      if (score >= SEVERITY[i].min && score <= SEVERITY[i].max) return SEVERITY[i];
    }
    return SEVERITY[SEVERITY.length - 1];
  }

  /**
   * 与 1986 常模比较
   * 返回：高于常模多少、Z 分数、百分位估计
   */
  function compareNorm(code, score) {
    var norm = NORMS.norm1986.factors[code];
    if (!norm) return null;
    var z = (score - norm.mean) / norm.sd;
    // 百分位：正态近似，并封顶在 1-99，避免 Z 极大时出现 100/0 这种不严谨的表述
    var pct = Math.round(normalCdf(z) * 100);
    if (pct > 99) pct = 99;
    if (pct < 1) pct = 1;
    return {
      normMean: norm.mean,
      normSd: norm.sd,
      diff: Math.round((score - norm.mean) * 100) / 100,
      z: Math.round(z * 100) / 100,
      aboveNorm: score > norm.mean,
      percentile: pct
    };
  }

  /** 标准正态分布 CDF 近似（Abramowitz-Stegun） */
  function normalCdf(z) {
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var d = 0.3989423 * Math.exp(-z * z / 2);
    var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  }

  /* ============================================================
   * 九、自检（开发时可用）
   * ============================================================ */
  function selfTest() {
    var errors = [];

    // 1. 题目数量
    if (QUESTIONS.length !== 90) errors.push('题目数量不是 90：' + QUESTIONS.length);

    // 2. 因子题号合计 90 且无重复
    var all = [];
    Object.keys(FACTOR_ITEMS).forEach(function (c) {
      FACTOR_ITEMS[c].forEach(function (id) { all.push(id); });
    });
    if (all.length !== 90) errors.push('因子题号合计不是 90：' + all.length);
    var uniq = all.slice().sort(function (a, b) { return a - b; });
    for (var i = 0; i < uniq.length; i++) {
      if (uniq[i] !== i + 1) { errors.push('题号不连续或重复，位置 ' + i + ' 值为 ' + uniq[i]); break; }
    }

    // 3. 因子 count 与实际题号数一致
    Object.keys(FACTORS).forEach(function (c) {
      if (FACTORS[c].count !== FACTOR_ITEMS[c].length) {
        errors.push(c + ' 的 count(' + FACTORS[c].count + ') 与题号数(' + FACTOR_ITEMS[c].length + ') 不符');
      }
    });

    // 4. 全选 1 → 总分 90，全选 5 → 总分 450
    var allOne = new Array(90).fill(1);
    var allFive = new Array(90).fill(5);
    if (calculate(allOne).total !== 90) errors.push('全选 1 总分应为 90');
    if (calculate(allFive).total !== 450) errors.push('全选 5 总分应为 450');

    // 5. 全选 1 → 各因子分均为 1，严重程度为正常
    var r1 = calculate(allOne);
    Object.keys(r1.factorScores).forEach(function (c) {
      if (r1.factorScores[c].score !== 1) errors.push(c + ' 全选 1 时因子分应为 1');
    });

    return { ok: errors.length === 0, errors: errors };
  }

  return {
    FACTORS: FACTORS,
    FACTOR_ITEMS: FACTOR_ITEMS,
    QUESTIONS: QUESTIONS,
    OPTIONS: OPTIONS,
    NORMS: NORMS,
    CUTOFF: CUTOFF,
    SEVERITY: SEVERITY,
    calculate: calculate,
    severityOf: severityOf,
    compareNorm: compareNorm,
    selfTest: selfTest,
    meta: {
      title: 'SCL-90 症状自评量表',
      fullName: 'Symptom Checklist 90',
      itemCount: 90,
      factorCount: 10,
      timeRange: '10-15 分钟',
      instruction: '请仔细阅读每一个项目，根据您最近一周（包括今天）的实际感觉进行评分，选择最符合您情况的选项。',
      disclaimer: '本测评是筛查工具，结果仅供参考，不构成心理诊断或医疗建议。如得分较高或持续困扰，请及时寻求精神科或心理科的专业帮助。'
    }
  };
});
