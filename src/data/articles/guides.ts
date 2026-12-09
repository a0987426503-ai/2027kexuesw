import type { ArticleEntry } from '@/types/articles';

export const GUIDE_ARTICLES: ArticleEntry[] = [
  {
    slug: 'monthly-annual-onetime-cost-math',
    hub: 'guides',
    title: '2027科学上网一个月多少钱合理？四种计费模型的真实账目与单GB精算',
    description:
      '基于 57 条真实套餐拆解月付月重置、年付月重置、年付整年总量与一次性买断包四种计费模型，给出不同用量人群的月均合理预算区间。',
    primaryKeyword: '科学上网一个月多少钱合理',
    secondaryKeywords: ['机场单GB流量价格怎么计算', '机场按量付费和包月套餐哪个更省'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_cost_decision',
    searchIntent: '商业调查与预算规划',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 6,
    summaryPoints: [
      '轻度浏览/AI对话（≤60GB/月）：合理月预算 9.9–18 元；主力日常（100–150GB/月）：19–25 元；重度影音/开发（300GB+）：40–70 元。',
      '市面存在 4 种计费模型，单 GB 跨度从 ¥0.124/GB（月重置年付）到 ¥1.46/GB（买断/整年总量），不能只看总价。',
      '实际可用流量还受节点倍率影响，初次购买务必先选最小月付档试线 7 天。',
    ],
    dynamicDataBlock: 'entry_monthly',
    sections: [
      {
        id: 'four-models',
        heading: '一、四种真实计费模型与单 GB 数学公式',
        paragraphs: [
          '在评估“科学上网一个月多少钱合理”之前，必须先厘清目前 20 家收录品牌与 57 条套餐背后的四种计费口径。许多新手只看首页标注的“低至 8 元/月”，却忽略了总流量与重置周期的差异。',
        ],
        table: {
          caption: '四种主流计费模型与数学公式对照',
          headers: ['计费模型', '样本数量', '单 GB 计算公式', '真实单价范围（原价）', '核心适用人群'],
          rows: [
            ['月付 · 每月重置', '34 条', '月付价 ÷ 月流量', '¥0.133 – ¥0.500 / GB', '新用户试线、不愿承担长约风险者'],
            ['年付 · 每月重置', '15 条', '年付总价 ÷ (月流量 × 12)', '¥0.107 – ¥0.222 / GB', '已实测满意后的长期主力保活用户'],
            ['年付 · 整年总量 (annual_total)', '2 条', '年付总价 ÷ 整年总量', '¥1.414 – ¥1.557 / GB', '仅适合极低频账号保活（每月不足 6GB）'],
            ['一次性不限时买断 (lifetime)', '6 条', '买断总价 ÷ 总流量', '¥1.327 – ¥1.460 / GB', '主线断网时的第二备用防失联气囊'],
          ],
        },
      },
      {
        id: 'budget-tiers',
        heading: '二、按月均实际流量划分的三档合理预算',
        paragraphs: [
          '根据对主流代理软件实际消耗的经验规律（纯文本查阅与 AI 对话每月约 10–35GB；常规 1080P/4K 视频及远程开发拉取镜像约 80–150GB；家庭多设备共享或大文件同步常超过 300GB），建议按需匹配以下预算带：',
        ],
        bullets: [
          '轻度刚需档（9.9–15 元/月，30–60GB）：适合仅查资料、收发邮件与轻量 AI 对话，避免为用不完的 150GB 买单。',
          '主流均衡档（18–25 元/月，100–150GB）：覆盖绝大多数单人全天候办公、ChatGPT/Claude 工作流与日常流媒体观看。',
          '重度多端档（40–70 元/月，300–400GB+）：适合多终端并发或高频视频创作者，购前需同步核查官方并发设备数限制。',
        ],
        callout: {
          tone: 'pending',
          title: '核验边界与动态观察说明',
          body: '以上单 GB 成本仅基于各服务商公开原价核算。本地晚高峰实际吞吐速率与流媒体体验处于「持续核验中」，AI 解锁处于「AI 兼容性观察中」（测试数据持续完善），请配合本站单 GB 计算器与 7 天试线清单实地核对。',
        },
      },
      {
        id: 'steps-to-calc',
        heading: '三、三步算出你的个人真实月均预算',
        paragraphs: ['打开客户端统计或操作系统流量监控，按以下三步即可在 1 分钟内确定合理预算：'],
        steps: [
          '盘点主力场景：是否含大量 4K 视频或 Docker/Git 镜像拉取？若无，60–120GB 通常已充足。',
          '叠加安全冗余：预留 20% 余量应对节点 1.5x–2x 倍率消耗或系统更新走代理。',
          '代入本站单 GB 成本计算器（/calculator/）筛出月付试错方案，再额外预备一份不限时包或低价月付作备用。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-g1-1',
        clusterId: 'cluster_cost_decision',
        question: '为什么不建议以低于 5 元/月的超低价无限流量作为主力标准？',
        answer: '跨境 IEPL/IPLC 物理专线与高质量中转存在固定带宽采购成本，违背成本底线的超低价产品往往面临严重超售拥塞或短周期关停风险。',
        targetKeywords: ['科学上网一个月多少钱合理'],
        verifiedAt: '2026-12-10',
      },
      {
        id: 'faq-g1-2',
        clusterId: 'cluster_cost_decision',
        question: '动态弹性定价的品牌（如闪跃）怎么计入月预算？',
        answer: '闪跃采用官网实时动态定价，数据库未预设固定月费，需以结账前官网实时展示套餐为准，不参与静态低价比较。',
        targetKeywords: ['机场单GB流量价格怎么计算'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '本站 57 条套餐精算数据库', url: '/calculator/', note: '实时读取 plans.json 原价与周期字段' },
      { label: '57 条套餐横向对比工作台', url: '/compare/', note: '核对月付/年付/一次性分布' },
      { label: '旗舰推荐品牌：环球梯完整档案与优惠码 HQ66', url: '/providers/huanqiuti/', note: '月付 19元/120GB 与 96元/年（60GB/月）核算样本' },
    ],
    relatedSlugs: ['annual-total-vs-monthly-reset-audit', 'lifetime-quota-backup-analysis', 'primary-backup-failover-strategy'],
  },
  {
    slug: 'annual-total-vs-monthly-reset-audit',
    hub: 'guides',
    title: '96元年付 vs 99元年付差在哪？基于17款年付真实数据的“整年总量”计费盲区解析',
    description:
      '同为百元以内年付套餐，96元/年（每月重置60GB）与99元/年（整年总量70GB）全年可用流量相差10倍以上。本文基于17款真实年付数据拆穿计费盲区。',
    primaryKeyword: '年付整年总量70GB和每月重置60GB区别',
    secondaryKeywords: ['96元年付机场每月60GB划算吗', '为什么不建议新手上来就买机场年付'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_cost_decision',
    searchIntent: '信息避坑与价格对比',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 5,
    summaryPoints: [
      '17 款年付中，15 款为 monthly_reset（每月重置 30–80GB），全年总量可达 540–960GB；仅 2 款为 annual_total（整年总量仅 70GB）。',
      '96 元/年（月重置 60GB）单价仅 ¥0.133/GB；而 99 元/年（整年 70GB）单价高达 ¥1.414/GB，相差超 10 倍。',
      '年付虽拉低月均支出，但存在服务商变更或链路波动的沉没风险，只建议在月付实测满 7–30 天后再切换。',
    ],
    dynamicDataBlock: 'annual_comparison',
    sections: [
      {
        id: 'blind-spot',
        heading: '一、看似差 3 块钱，为什么实际可用流量差了 10 倍？',
        paragraphs: [
          '在日常检索“96元年付机场”时，用户最容易被相近的总价迷惑：市面上既有 89–96 元/年的方案，也有 99–109 元/年的轻量包。如果你没有核对 data_period 字段（monthly_reset vs annual_total），就会把“一整年一共 70GB”错看成“每个月给 70GB”。',
          '一旦前两个月正常观看流媒体用掉 70GB，整年总量型套餐就会在年内提前耗尽断流，被迫重新购买。',
        ],
        table: {
          caption: '两种百元内年付核心指标直接对比',
          headers: ['对比项', 'monthly_reset（如 96元/年）', 'annual_total（如 99元/年）'],
          rows: [
            ['标称额度描述', '60 GB / 月（每月重置）', '70 GB / 年（整年总计，不月重置）'],
            ['全年理论可用上限', '720 GB', '70 GB'],
            ['月均可用折算', '60 GB / 月', '约 5.83 GB / 月'],
            ['折合单 GB 成本', '¥0.133 / GB', '¥1.414 / GB'],
          ],
        },
      },
      {
        id: 'risk-boundary',
        heading: '二、为什么仍不建议新手首单直接买年付？',
        paragraphs: [
          '即使某款 96 元/年（每月重置 60GB）在账面上极其划算，跨多家真实竞品测评（如 GitHub 开源清单与多家技术博客）都反复指出同一铁律：代理服务受上游运营商路由、政策调整及商家运维稳定性影响极大。',
        ],
        bullets: [
          '网络适配具有强地域差异：同一线路在甲地联通晚高峰跑满，在乙地电信校园网可能频繁丢包。',
          '先买 15–25 元月付或 9.9 元轻量月付试水，即使不匹配也可在一个周期内无痛止损。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-g2-1',
        clusterId: 'cluster_cost_decision',
        question: '哪些品牌的年付属于 annual_total 整年总量？',
        answer: '在当前 57 条真实套餐库中，灵动云（99元/70GB/年）与暮光加速（109元/70GB/年）明确标为 annual_total 整年总量，其余 15 款年付均为每月重置。',
        targetKeywords: ['年付整年总量70GB和每月重置60GB区别'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: 'plans.json 17 款年付审计数据', url: '/compare/', note: '实时校验 annual_total 枚举字段' },
      { label: '单 GB 成本精算器', url: '/calculator/', note: '内置月重置与整年总量不同除数公式' },
      { label: '旗舰推荐：环球梯 96元/年（60GB/月）档案', url: '/providers/huanqiuti/', note: '核对年付每月重置口径示例' },
    ],
    relatedSlugs: ['monthly-annual-onetime-cost-math', 'lifetime-quota-backup-analysis', 'first-month-7day-trial-sop'],
  },
  {
    slug: 'lifetime-quota-backup-analysis',
    hub: 'guides',
    title: '169元到239元一次性不限时流量包适合当备用吗？6款买断制单价与保活风险拆解',
    description:
      '横向拆解 6 款真实一次性不限时流量包（169–239 元，120–180GB）的单 GB 成本与长期保活风险，对比低价月付备用方案给出冷静选购边界。',
    primaryKeyword: '一次性不限时流量包适合什么人买',
    secondaryKeywords: ['隐形人飞V灵动云一次性流量包对比', '机场按量付费和包月套餐哪个更省'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_cost_decision',
    searchIntent: '商业调查与备用容灾选型',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'pending_field_test',
    readingMinutes: 5,
    summaryPoints: [
      '收录库共有 6 款买断制不限时包（169–239 元 / 120–180GB），单 GB 原价集中在 ¥1.327–¥1.454/GB。',
      '与按量低价型相比，这 6 款均定位中高端专线备用，且目前最新 AFF 清单均未提供专属优惠码。',
      '买断制最大隐患并非单价，而是“长期不用但商家中途停止运维”的跨年保活风险，切忌大额囤积。',
    ],
    dynamicDataBlock: 'onetime_comparison',
    sections: [
      {
        id: 'who-fits',
        heading: '一、买断制流量包适合谁，不适合谁？',
        paragraphs: [
          '不限时流量包的核心价值在于“消除每月清零的时间焦虑”。如果你每年仅在短期出差、特定学术检索，或者作为主力专线突发断线时的第二条应急备线（月耗仅 3–8GB），买一份 120–160GB 的不限时包可用一年以上而无需每月记挂续费。',
          '相反，如果你的月均流量稳定高于 30GB，购买 15–24 元月付档或 96 元/年（月重置 60GB）档的单 GB 成本（¥0.13–0.25/GB）要便宜 5–10 倍，完全不应购买买断包作为主力。',
        ],
      },
      {
        id: 'six-packs-vs-budget',
        heading: '二、169–239 元买断包 vs 9.9 元/月轻度备用怎么算账？',
        paragraphs: [
          '很多用户纠结：买一份 ¥169 的 120GB 不限时包，和直接选 ¥9.9/月 60GB 轻量月付当备用，哪个更稳妥？我们可以用时间成本与现金流来对比：',
        ],
        bullets: [
          '若主力全年极稳、备用线全年只用 10GB：不限时包一次性投入 169 元（假设商家持续稳定运营 2 年，年均摊 84.5 元且省去每月续费）。',
          '若注重资金安全上限：按需在突发月份才去续费 9.9 元或 15 元小月付，单次最大暴露风险仅十几元，完全不受商家长期存续影响。',
        ],
        callout: {
          tone: 'pending',
          title: '后续体验观察提示',
          body: '6 款提供买断包的服务商在本地宽带晚高峰的实时连通率与延迟均处于「持续核验中」（测试数据持续完善）。建议优先从其最小月付档验线顺畅后，再考虑加购不限时备用包。',
        },
      },
    ],
    faqs: [
      {
        id: 'faq-g3-1',
        clusterId: 'cluster_cost_decision',
        question: '一次性不限时流量包真的“永久有效”吗？',
        answer: '“不限时”仅代表流量本身不按月/年定时清零，前提是该服务商持续正常运营且您遵守并发规则。因此不建议单次购买远超个人 1 年以上消耗量的买断包。',
        targetKeywords: ['一次性不限时流量包适合什么人买'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: 'plans.json 6 款一次性流量包明细', url: '/compare/', note: '按 lifetime_quota 字段提取' },
      { label: '公开行业按量付费对比参考', url: 'https://kerrynotes.com/', note: '核对不限时备线行业定位逻辑' },
    ],
    relatedSlugs: ['primary-backup-failover-strategy', 'annual-total-vs-monthly-reset-audit', 'monthly-annual-onetime-cost-math'],
  },
  {
    slug: 'entry-monthly-plans-comparison',
    hub: 'guides',
    title: '15元到25元入门月付档怎么挑？月付基础套餐单GB成本与最新优惠码核算',
    description:
      '汇总 15–25 元核心入门月付档位真实参数，按单 GB 成本、协议支持及最新 AFF 有效优惠码（含无码明确披露）横向对比，辅助首月试线决策。',
    primaryKeyword: '月付15元到25元机场套餐有哪些',
    secondaryKeywords: ['光年梯光速云可信云性价比评测', '大佬云月付与年付方案值不值得买', '云界线150GB套餐与优惠码实付核算'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_provider_specs',
    searchIntent: '交易比价与首购筛选',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'pending_field_test',
    readingMinutes: 5,
    summaryPoints: [
      '15–25 元价位带覆盖了绝大多数主力专线品牌的起步月付档，流量跨度从 30～50GB 到 150GB/月不等。',
      '单看每 GB 原价，云界线（22元/150GB，¥0.147/GB）、环球梯（19元/120GB，¥0.158/GB）与光年梯（18元/110GB，¥0.164/GB）处于较低区间。',
      '本价位中快狸（kuaili）标称区间为 30～50GB，算价时强制按下限 30GB 保守测算。',
    ],
    dynamicDataBlock: 'entry_monthly',
    sections: [
      {
        id: 'price-band-logic',
        heading: '一、15–25 元月付带的三层细分化定位',
        paragraphs: [
          '在 20 家正式收录品牌中，除了极连云（9.9元起步）、浪网（30元起步）和闪跃（动态实时定价）外，其余绝大部分品牌的入口月付都集中在 15 元至 25 元之间，可分为三个小梯队：',
        ],
        bullets: [
          '15 元轻量敲门档（50–60GB）：适合纯工作查阅与代码拉取试线，如可信云（60GB）、速界（50GB）、边缘节点（50GB）与快狸（30～50GB）。',
          '18–20 元标准入门档（100–120GB）：兼顾日常网页、AI 与轻度视频，如光年梯（18元/110GB）、光速云（18元/100GB）、环球梯（19元/120GB）、大佬云（19.99元/100GB）、灵动云（20元/100GB）、暮光加速（20元/120GB）。',
          '22–25 元高配月付档（120–150GB）：流量冗余充裕，包含云界线（22元/150GB）、闪电鼠（22元/120GB）、神行加速（23元/120GB）、榴莲云（24元/140GB）、隐形人（24元/144GB）、飞V（25元/150GB）、梯子云（25元/125GB）等。',
        ],
      },
      {
        id: 'promo-truth',
        heading: '二、优惠码真实核验与防过时提示',
        paragraphs: [
          '网络上大量旧文章仍在沿用已变更的历史优惠码，导致新手结账时提示无效或错误。本站禁止在正文中硬编码历史旧码，下方实时套餐对照表及优惠码汇总页均统一从最新确认的 aff-links.json 动态读取，并对未提供优惠码的品牌直接标为「暂无优惠码」，结账前请以官方实时页面结算金额为准。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-g4-1',
        clusterId: 'cluster_provider_specs',
        question: '15–25 元这个价位带标称的 IEPL 专线都包含吗？',
        answer: '各品牌均在其公开参数中标注了 IEPL/IPLC 或专线接入，但实际线路详情处于「线路资料整理中」，晚高峰表现处于「持续核验中」，建议首月试用观察后再判断。',
        targetKeywords: ['月付15元到25元机场套餐有哪些'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '20 家正式品牌数据库', url: '/providers/', note: '实时按 15–25 元月付参数筛选' },
      { label: '官方优惠码核验汇总页', url: '/deals/', note: '核对最新有效优惠码与无码状态' },
      { label: '旗舰推荐：环球梯 19元/120GB 详情与选购指南', url: '/providers/huanqiuti/', note: '15–25 元入门月付带重点对比样本' },
    ],
    relatedSlugs: ['monthly-annual-onetime-cost-math', 'first-month-7day-trial-sop', 'traffic-multiplier-and-budget-control'],
  },
  {
    slug: 'traffic-multiplier-and-budget-control',
    hub: 'guides',
    title: '节点倍率2x与0.5x如何改变真实可用流量？从9.9元到大流量档的预算控制模型',
    description:
      '拆解节点倍率扣费机制对真实月耗量的影响，并结合 300GB–800GB 重度大流量档与 9.9 元低价档数据，建立不超支的流量预算模型。',
    primaryKeyword: '节点倍率2x和0.5x怎么影响真实可用流量',
    secondaryKeywords: ['9.9元超低价机场和25元专线差在哪里', '300GB以上大流量机场套餐横向对比', '浪网30元月付400GB大流量适合谁'],
    keywordTier: 'medium_p1',
    clusterId: 'cluster_cost_decision',
    searchIntent: '流量扣费机理与重度预算规划',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'pending_field_test',
    readingMinutes: 5,
    summaryPoints: [
      '真实扣费公式：账面扣除流量 = 实际下载/上传流量 × 节点倍率（如使用 2x 专线节点看 10GB 视频，后台扣减 20GB）。',
      '选购大流量月付（300GB–800GB）时，应同步在客户端规则中将大文件下载或国内云盘分流出去，并留意是否使用 0.5x/1x 普通中转节点分担日常流媒体。',
      '从 9.9 元轻量月付到 70–110 元大流量档，定价反映的是流量池配额与带宽冗余定位差异，并非单纯快慢之分。',
    ],
    dynamicDataBlock: 'heavy_quota',
    sections: [
      {
        id: 'multiplier-math',
        heading: '一、节点倍率扣费公式与“流量突然消失”原因',
        paragraphs: [
          '不少新手买了 100GB 月付套餐，才看了一两周视频就提示流量耗尽，核心原因往往不是偷跑流量，而是客户端自动切换到了高倍率节点（例如 2x、3x、5x 的高成本 IPLC/家宽节点）。',
          '通用计费逻辑为：后台扣除量 = 实际产生上下行字节 × 节点标注倍率。部分服务商对高成本原生 IP 或冷门地区线路会设置高于 1x 的倍率，而普通负载较轻的节点有时会设置 0.5x 或 1x。具体某家品牌各节点的实时倍率系数，目前均以官网节点列表为准（本站处于持续核验中，测试数据持续完善）。',
        ],
      },
      {
        id: 'heavy-tiers',
        heading: '二、300GB 以上重度月付档与家庭共享预算边界',
        paragraphs: [
          '当团队协作、多设备客厅影音或大体积模型/镜像同步使月真实消耗超过 200GB 时，与其买两个 100GB 基础档，不如直接对照下方 300GB–800GB 大流量档位：',
        ],
        bullets: [
          '先关闭操作系统自动更新（如 Windows Update / Steam 游戏更新）走代理，避免一晚跑掉上百 GB。',
          '多人或家庭共用订阅前，务必阅读官网并发设备数（device_limit_type）条款，避免因同时在线 IP 过多触发风控暂停。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-g5-1',
        clusterId: 'cluster_cost_decision',
        question: '节点倍率会不会把双向流量（上传+下载）都算进去？',
        answer: '绝大多数机场面板均按双向总流量（Upload + Download）乘以节点倍率统计，因此高上传场景（如网盘备份、直播推流）消耗速度会显著快于纯网页浏览。',
        targetKeywords: ['节点倍率2x和0.5x怎么影响真实可用流量'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: 'plans.json 300GB+ 大流量套餐', url: '/compare/', note: '实时读取 ≥300GB 档位价格与配额' },
      { label: '单 GB 成本计算器', url: '/calculator/', note: '提示倍率对有效容量的影响边界' },
    ],
    relatedSlugs: ['monthly-annual-onetime-cost-math', 'entry-monthly-plans-comparison', 'primary-backup-failover-strategy'],
  },
  {
    slug: 'primary-backup-failover-strategy',
    hub: 'guides',
    title: '“1主力+1备用”双机场容灾架构：月付试线搭配买断包的低风险高可用预算方案',
    description:
      '如何在可控预算下实现断网无感切换？提供“1 主力专线 + 1 备用容灾”三种搭配预算模型与 Clash/Mihomo fallback 策略组思路。',
    primaryKeyword: '主力和备用双机场容灾怎么搭配最省钱',
    secondaryKeywords: ['外贸与独立开发者每月科学上网合理预算', '极连云9.9元月付适合当备用吗'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_cost_decision',
    searchIntent: '高可用方案组合与容灾架构',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 5,
    summaryPoints: [
      '不要把鸡蛋放在同一个篮子里：任何单一服务商都可能面临域名调整、线路割接或突发波动，刚需人群必须配置第二条备用通道。',
      '最佳实践是在同一客户端通过 fallback / url-test 策略组实现主线超时自动切备线。',
      '推荐尽量使主力与备用采用不同协议栈（如主力 VLESS + 备用 Trojan）以增强极端网络环境下的抗单一协议阻断冗余。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'three-combos',
        heading: '一、三种落地的“1 主力 + 1 备用”预算组合模型',
        paragraphs: ['结合 20 家收录品牌公开价位，可按实际工作强度选择以下三种组合：'],
        table: {
          caption: '双机场容灾组合预算对比',
          headers: ['组合级别', '主力线配置', '备用线配置', '月均总成本估算', '适用场景'],
          rows: [
            ['极简低预算组合', '15–19 元月付主力（如可信云/环球梯）', '9.9 元极连云轻量月付（Trojan 协议互补）', '约 ¥25–¥29 / 月', '学生党、轻度开发者'],
            ['长持开发/外贸组合', '22–25 元大流量月付（如云界线/神行/飞V）', '169–199 元一次性不限时包（如梯子云/灵动云）', '主力 ¥22–25/月 + 一次性兜底', '远程办公、跨境电商、高频 AI 调用'],
            ['低频极稳防失联组合', '96 元/年每月重置 60GB（经 7 天月付试线后升级）', '任意 1 款不限时流量包作应急备线', '年均折合 ¥8/月 + 一次性兜底', '已有长期稳定宽带匹配者'],
          ],
        },
      },
      {
        id: 'protocol-diversity',
        heading: '二、为什么主力与备用要刻意错开协议与运营商上游？',
        paragraphs: [
          '如果主力与备用两家刚好使用完全相同的入口区域与传输协议，当特定省份骨干网对某一类特征流触发临时限速时，两条线路可能同时抖动。因此在挑选备用线时（例如主力用 VLESS 架构的 IEPL 线，备用搭配 Trojan 协议的极连云或双栈协议），能显著提升容灾覆盖面。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-g6-1',
        clusterId: 'cluster_cost_decision',
        question: '备用机场平常不用时会自动扣费吗？',
        answer: '如果是“月付/年付”，无论用不用到期都会重置或扣减时间；如果是“一次性不限时（lifetime_quota）”流量包，在服务商正常运营期间不用则不扣流量。',
        targetKeywords: ['主力和备用双机场容灾怎么搭配最省钱'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '20 家品牌协议与套餐库', url: '/providers/', note: '区分 VLESS 与 Trojan 协议组合' },
      { label: '墙妈妈双保险策略参考', url: 'https://www.wallmama.com/', note: '参考多渠道容灾混合策略共识' },
    ],
    relatedSlugs: ['lifetime-quota-backup-analysis', 'entry-monthly-plans-comparison', 'first-month-7day-trial-sop'],
  },
  {
    slug: 'first-month-7day-trial-sop',
    hub: 'guides',
    title: '新用户首月7天试线验收清单：购前查售后规则、晚高峰单线程测速与换线止损标准',
    description:
      '本站不虚构跑分截图，改教用户用标准化 7 天 SOP 亲自验货：从购前截图留存并发/退款条款，到晚 20:30–23:00 本地宽带单线程测试与止损线。',
    primaryKeyword: '首月试线7天验收清单与换线止损标准',
    secondaryKeywords: ['机场购买前退款政策和并发设备数怎么核对', '如何测试节点真实下载速度而不只是看延迟ms', '机场跑路前兆与运营年限核查清单'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_provider_specs',
    searchIntent: '实操验收指南与风险控制',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 6,
    summaryPoints: [
      '不要迷信第三方博客给出的满分跑分图，因为宽带运营商与地域路由对实际速度影响极大，本地 7 天实测才是唯一金标准。',
      '购买前务必在服务商官网确认“并发设备限制”、“是否允许退款/按天扣费”与“域名防失联方式”。',
      '测速不能只看客户端的延迟（ms），必须结合晚高峰单线程下载吞吐与长连接稳定性来验收。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'pre-buy-check',
        heading: '一、付款前的三项必查项（5 分钟防坑）',
        paragraphs: [
          '在 20 家收录品牌的公开字段中，device_limit_type（并发设备数）与 refund_policy（退款政策）均标注“以官网实时规则为准”。因此在付款前请自己完成以下核对：',
        ],
        steps: [
          '核对并发规则：确认是限制“同时在线设备数”（如 3–5 台）还是“同时在线 IP 数”，避免在办公室+手机+家里软路由同时挂载触发封禁。',
          '截图留存售后条款：查看服务条款中是否支持新购 24 小时内不满意退款，以及若采用支付宝/微信支付是否有手续费扣除。',
          '永远从最小月付档下单：初次接触任何新品牌，即使有 89/96 元特惠年付，也务必先买一个月付试线。',
        ],
      },
      {
        id: '7day-sop',
        heading: '二、首月前 7 天标准化自测验收表',
        paragraphs: ['建议将测试重心放在每晚 20:30–23:00 跨网最拥堵时段，按以下节奏验收：'],
        table: {
          caption: '7 天本地验收日程与止损标准',
          headers: ['测试阶段', '核心检查动作', '合格标准', '触发换线止损信号'],
          rows: [
            ['Day 1 · 接入校验', '导入原生订阅至 Clash Verge Rev / 小火箭，核对节点数与倍率', '订阅一次拉取成功，无未知异常 5x 倍率全覆盖', '订阅频繁 403/空节点且工单 24 小时无响应'],
            ['Day 2–4 · 晚高峰压测', '晚 21:00 在目标地区节点打开 YouTube 4K 统计面板（Stats for nerds）与单线程文件下载', 'Connection Speed 稳定支撑目标画质，无频繁回落缓冲', '连续三晚丢包断流、单线程不足 5Mbps'],
            ['Day 5–7 · AI 与长连接', '连续开启 ChatGPT / Claude / SSH 长连接工作 2 小时', '对话不断连、不频繁跳验证码或地区 403', '大量节点被标为纯机房脏 IP 无法正常对话'],
          ],
        },
      },
    ],
    faqs: [
      {
        id: 'faq-g7-1',
        clusterId: 'cluster_provider_specs',
        question: '客户端测速显示延迟 40ms，为什么打开网页和视频还是很卡？',
        answer: '客户端内置的 URL-Test 延迟往往只代表节点在那一瞬间建立 TCP/TLS 握手的响应时间，不能反映持续大流量下载时的晚高峰丢包与限速情况，必须看实际视频缓冲速率或单线程下载吞吐。',
        targetKeywords: ['如何测试节点真实下载速度而不只是看延迟ms'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '20 家品牌实时参数入口', url: '/providers/', note: '获取官网实时规则校验路径' },
      { label: '机场观察站及多家实测方法论', url: 'https://www.jichangtuijian.blog/', note: '参考购前核对清单逻辑' },
    ],
    relatedSlugs: ['entry-monthly-plans-comparison', 'primary-backup-failover-strategy', 'evening-peak-and-isp-congestion'],
  },
  {
    slug: 'commercial-vpn-vs-proxy-vs-vps',
    hub: 'guides',
    title: '商业VPN、专线机场与VPS自建2027怎么选？四维成本、隐私托管边界与运维对比',
    description:
      '面对海外传统商业 VPN、国内专线中转机场与自己买 VPS 搭建节点三条路线，从过境抗封锁能力、隐私审计、月均支出与折腾门槛客观对比。',
    primaryKeyword: '商业VPN和专线机场2027怎么选',
    secondaryKeywords: ['2027科学上网推荐', '机场主能看到用户的哪些上网数据：传输加密边界科普'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_security_privacy',
    searchIntent: '顶层架构选型比较',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'public_specs_verified',
    readingMinutes: 6,
    summaryPoints: [
      '商业 VPN（海外大厂）优势在于正规公司无日志审计与一键客户端零门槛，但在国内严打期往往面临服务器 IP 被大面积精准拦截、晚高峰公网中转速率有限的短板。',
      '专线机场在境内路由适配（IEPL/IPLC）、多地区分流灵活度与 ¥15–25/月性价比上占绝对优势，但核心短板在于托管方规模较小、存在隐私信任边界。',
      'VPS 自建（VLESS-Reality）能独享干净 IP 且不与陌生人共享出口风控，但需自行承担服务器续费、IP 被封换机与安全运维成本。',
    ],
    dynamicDataBlock: 'none',
    sections: [
      {
        id: 'three-way-matrix',
        heading: '一、三条技术路径的四维客观对比',
        paragraphs: ['没有任何一种方案在所有维度都是满分，选型的关键在于明确自己最看重“省心、性价比、还是独享 IP 隐私”：'],
        table: {
          caption: '商业 VPN vs 专线机场 vs VPS 自建四维对照',
          headers: ['对比维度', '海外商业 VPN', '付费专线/中转机场', 'VPS 自建（如 Reality）'],
          rows: [
            ['月均经济成本', '较高（约 ¥40–90 / 月）', '高性价比（主流 ¥9.9–25 / 月）', '中等偏高（优质优化线路 VPS 常 ¥35–80+ / 月）'],
            ['晚高峰与抗干扰', '传统 OpenVPN/WireGuard 特征明显，易受干扰', 'IEPL/IPLC 物理专线或现代协议抗阻断强', '普通公网直连晚高峰易丢包，需买 CN2/9929 优化鸡'],
            ['IP 独享与 AI 风控', '万人共享出口，偶发验证码', '共享出口为主（视落地策略而定）', '独享原生/机房 IP，个人掌控会话连续性'],
            ['上手门槛与运维', '极低（装 App 即用）', '中等（需搭配 Clash Verge / 小火箭）', '高（需懂 Linux、端口防火墙与内核更新）'],
          ],
        },
      },
      {
        id: 'privacy-boundary',
        heading: '二、使用机场时服务商到底能看到什么？（加密边界科普）',
        paragraphs: [
          '当你在浏览器访问 HTTPS 网站（地址栏带锁图标）时，你的聊天内容、账号密码与网页正文均经过端到端 TLS 加密，代理服务商无法解密具体内容；但服务商的入口/出口服务器仍能观测到“你何时连接、向哪个目标域名（SNI/DNS）发起了多大流量的请求”。',
          '因此，涉密金融、国内网银、政务应用与工作内网系统，务必通过客户端 Rule 分流规则严格走直连（DIRECT），既提升速度又缩小暴露面。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-g8-1',
        clusterId: 'cluster_security_privacy',
        question: '普通办公用户能用“VPS自建 + 机场”混搭吗？',
        answer: '非常适合进阶用户：日常流媒体和大流量下载走高性价比机场，而高敏感度的海外账号或特定研发服务走自建独享 IP 节点，通过 Clash/sing-box 分流规则统一接管。',
        targetKeywords: ['商业VPN和专线机场2027怎么选'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '墙妈妈商业 VPN 与机场比较框架', url: 'https://www.wallmama.com/', note: '参考商业 VPN 与机场边界维度' },
      { label: '本站 20 家收录品牌价格基准', url: '/providers/', note: '核对机场入门价位区间' },
    ],
    relatedSlugs: ['primary-backup-failover-strategy', 'dns-webrtc-ipv6-leak-checklist', 'ip-asn-reputation-and-ai-403', 'huanqiuti-buying-and-plan-guide'],
  },
  {
    slug: 'huanqiuti-buying-and-plan-guide',
    hub: 'guides',
    title: '环球梯购买指南与套餐对比：19元月付120GB vs 96元年付60GB/月怎么选？优惠码HQ66实务核对',
    description:
      '系统整理全站第一旗舰推荐品牌环球梯（huanqiuti）的两款核心套餐参数、单 GB 成本核算、HQ66 优惠码核验要点、适用场景与购买前注意事项。',
    primaryKeyword: '环球梯购买指南19元月付与96元年付怎么选',
    secondaryKeywords: ['环球梯套餐价格与优惠码HQ66', '环球梯品牌介绍与适用场景', '环球梯常见问题FAQ'],
    keywordTier: 'core_p0',
    clusterId: 'cluster_provider_specs',
    searchIntent: '环球梯购前决策、套餐比较与优惠核对',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    verifiedAt: '2026-12-10',
    verificationState: 'pending_field_test',
    readingMinutes: 6,
    summaryPoints: [
      '「旗舰推荐」为本站重点运营与参数展示定位（非第三方测速榜单排名）；环球梯（huanqiuti）在公开资料库中标称 IEPL 线路架构与 VLESS 协议支持。',
      '月付特惠 ¥19/月提供 120GB 月重置流量（约 ¥0.158/GB），适合首月试用或中高流量需求；年付特惠 ¥96/年（折合 ¥8/月）每月重置 60GB（约 ¥0.133/GB），适合稳定轻量续航。',
      '下单前可核验当前有效优惠码 HQ66 的实时结算折扣适用范围，建议先完成 7 天月付观察后再决定是否转年付。',
    ],
    dynamicDataBlock: 'entry_monthly',
    sections: [
      {
        id: 'flagship-plans-breakdown',
        heading: '一、环球梯两款核心套餐单 GB 成本与周期口径比较',
        paragraphs: [
          '根据本站只读数据库 plans.json 的最新核对记录，环球梯（huanqiuti）共收录两档结构清晰的主力套餐：一档偏向月付充足流量试错，另一档偏向低月均成本的年付周期方案。两档套餐均采用 monthly_reset（每月重置流量）口径，不与“整年总量仅 60–70GB”类微流量包混淆。',
        ],
        table: {
          caption: '环球梯（huanqiuti）官方收录套餐精算对照表',
          headers: ['套餐名称', '标称定价', '周期与流量口径', '折合月成本与单 GB 原价', '适用定位建议'],
          rows: [
            ['月付特惠 120GB', '¥19 / 月', 'monthly_reset · 每月 120GB', '¥19.00 / 月 · 约 ¥0.158 / GB', '首月试线验证、临时重度网页与 AI 开发调用'],
            ['年付特惠 96元/年', '¥96 / 年', 'monthly_reset · 每月 60GB（全年共 720GB）', '折合 ¥8.00 / 月 · 约 ¥0.133 / GB', '已确认本地宽带契合度后的长期轻量日常续航'],
          ],
        },
        callout: {
          tone: 'pending',
          title: '实测状态与定位披露',
          body: '环球梯在本站享有全站第一旗舰推荐展示位，属于本站重点展示与专题运营定位，并非第三方机构测评排名。其晚高峰实际带宽、具体落地节点延迟与流媒体/AI 解锁兼容性目前均处于「持续核验中 / 线路资料整理中 / AI 兼容性观察中」，本文不编造测速跑分或用户好评率。',
        },
      },
      {
        id: 'promo-code-and-checkout',
        heading: '二、官方优惠码 HQ66 核验与购前四步注意事项',
        paragraphs: [
          '从最新 aff-links.json 核对记录可见，环球梯当前登记的最新有效优惠码为 HQ66。与网上流传的各类过期旧码不同，本站全站页脚、优惠码专题与详情页均实时读取同一字段。下单时建议遵循以下购前核对流程：',
        ],
        steps: [
          '通过本站安全中转入口 /go/huanqiuti/ 访问官方页面，核对域名及 HTTPS 证书，避免误入搜索引擎仿冒钓鱼站。',
          '若为首次购买，优先选择「月付特惠 19元 / 120GB」，单次试错预算封顶在 19 元以内。',
          '结算页填入优惠码 HQ66，以官方前端实际显示的应付金额及该码适用套餐规则为准（部分特价年付档可能存在独立活动规则）。',
          '付款开通后，先对照《环球梯使用教程与全平台客户端配置》导入订阅，并用 3–7 天晚高峰（21:00–22:30）观察本地移动/电信/联通实际连通效果。',
        ],
      },
      {
        id: 'scenarios-fit',
        heading: '三、谁更适合优先对比或购买环球梯？',
        paragraphs: [
          '结合价位与流量设计，以下两类人群可优先将环球梯纳入首轮对比范围：',
        ],
        bullets: [
          '预算控制在 20 元/月以内、需要 100GB 以上月重置流量且希望同时了解 VLESS 协议生态的新手与通勤用户（19 元 / 120GB 档位单 GB 原价 ¥0.158/GB 处于 15–25 元带较低水平）。',
          '日均流量消耗低于 2GB/天、关注单月均摊控制在 10 元以内、且倾向每月定量重置而非整年微流量包的老用户（96 元/年每 30 天重置 60GB）。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-hq-g1',
        clusterId: 'cluster_provider_specs',
        question: '环球梯年付 96 元是整年共 60GB，还是每月有 60GB？',
        answer: '根据 plans.json 真实字段记录，环球梯 96 元/年套餐采用 monthly_reset（每月重置）口径，即每月重置 60GB 可用流量，折合每月成本 8 元（¥0.133/GB），并非整年合计只有 60GB。',
        targetKeywords: ['环球梯套餐价格与优惠码HQ66'],
        verifiedAt: '2026-12-10',
      },
      {
        id: 'faq-hq-g2',
        clusterId: 'cluster_provider_specs',
        question: '环球梯优惠码 HQ66 在所有套餐都能使用吗？',
        answer: '优惠码 HQ66 为本站同步的最新登记码，但各家特价年付或活动档位有时会设有特定叠加限制，请务必以官方网站结算页输入 HQ66 后显示的最终减免金额为准。',
        targetKeywords: ['环球梯套餐价格与优惠码HQ66'],
        verifiedAt: '2026-12-10',
      },
    ],
    sources: [
      { label: '旗舰品牌：环球梯完整档案与 /go/ 官方入口', url: '/providers/huanqiuti/', note: '实时读取 providers/plans/aff-links 数据' },
      { label: '环球梯全平台客户端导入与配置教程', url: '/clients/huanqiuti-setup-and-client-tutorial/', note: '涵盖 Clash Verge Rev / FlClash / Shadowrocket / sing-box' },
      { label: '单 GB 成本精算器', url: '/calculator/', note: '输入流量需求对比环球梯与其余 19 家品牌' },
    ],
    relatedSlugs: ['huanqiuti-setup-and-client-tutorial', 'entry-monthly-plans-comparison', 'annual-total-vs-monthly-reset-audit', 'first-month-7day-trial-sop'],
  },
];
