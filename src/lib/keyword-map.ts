import type { KeywordTier, TopicClusterId } from '@/types/seo';

export interface PageKeywordMapping {
  path: string;
  pageType: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  tier: KeywordTier;
  clusterId: TopicClusterId;
  searchIntent: string;
  indexable: boolean;
}

export const CORE_PAGE_KEYWORD_MAP: PageKeywordMapping[] = [
  {
    path: '/',
    pageType: '首页工程决策工作台',
    primaryKeyword: '2027科学上网推荐',
    secondaryKeywords: ['科学上网一个月多少钱合理', '20家主流机场参数核对'],
    tier: 'core_p0',
    clusterId: 'cluster_provider_specs',
    searchIntent: '商业调查与选型分流入口',
    indexable: true,
  },
  {
    path: '/providers/',
    pageType: '20家正式品牌数据库',
    primaryKeyword: '20家主流机场参数核对',
    secondaryKeywords: ['2027靠谱机场品牌对比', '机场跑路前兆与运营年限核查清单'],
    tier: 'core_p0',
    clusterId: 'cluster_provider_specs',
    searchIntent: '多品牌参数检索与筛选',
    indexable: true,
  },
  {
    path: '/providers/[brandId]/',
    pageType: '独立品牌参数档案页（20页）',
    primaryKeyword: '{品牌名} 套餐参数与优惠码核验',
    secondaryKeywords: ['{品牌名} 单GB成本', '{品牌名} 月付年付对比'],
    tier: 'medium_p1',
    clusterId: 'cluster_provider_specs',
    searchIntent: '单一品牌商业调查与购前参数核对',
    indexable: true,
  },
  {
    path: '/providers/candidates/',
    pageType: '3家候选品牌隔离观察区',
    primaryKeyword: '云图机场鲲鹏加速瞬云候选观察记录',
    secondaryKeywords: [],
    tier: 'longtail_p2',
    clusterId: 'cluster_provider_specs',
    searchIntent: '低权重候选信息存档（不入主榜）',
    indexable: false,
  },
  {
    path: '/compare/',
    pageType: '套餐筛选与交互对比工作台',
    primaryKeyword: '2027靠谱机场品牌对比',
    secondaryKeywords: ['月付15元到25元机场套餐有哪些', '300GB以上大流量机场套餐横向对比', '一次性不限时流量包适合什么人买'],
    tier: 'core_p0',
    clusterId: 'cluster_cost_decision',
    searchIntent: '多条件套餐筛选与并排比对',
    indexable: true,
  },
  {
    path: '/calculator/',
    pageType: '单GB成本精算器',
    primaryKeyword: '机场单GB流量价格怎么计算',
    secondaryKeywords: ['科学上网一个月多少钱合理', '年付整年总量70GB和每月重置60GB区别', '96元年付机场每月60GB划算吗'],
    tier: 'core_p0',
    clusterId: 'cluster_cost_decision',
    searchIntent: '成本核算工具与计费边界决策',
    indexable: true,
  },
  {
    path: '/deals/',
    pageType: '优惠码与官方推广入口核验页',
    primaryKeyword: '机场优惠码怎么用最划算',
    secondaryKeywords: ['机场续费涨价或优惠码失效怎么应对'],
    tier: 'medium_p1',
    clusterId: 'cluster_provider_specs',
    searchIntent: '交易前折扣码核验与跳转',
    indexable: true,
  },
  {
    path: '/methodology/',
    pageType: '数据核验、评测方法论与变更日志页',
    primaryKeyword: '2027科学上网评测方法与数据核验标准',
    secondaryKeywords: ['机场单GB计算口径', '待验证实测状态说明'],
    tier: 'longtail_p2',
    clusterId: 'cluster_security_privacy',
    searchIntent: 'E-E-A-T 方法论透明核验',
    indexable: true,
  },
  {
    path: '/about/',
    pageType: '编审职责、核查流程与纠错入口页',
    primaryKeyword: '关于2027科学上网编审机制与纠错说明',
    secondaryKeywords: ['代理评测真实性核查流程'],
    tier: 'longtail_p2',
    clusterId: 'cluster_security_privacy',
    searchIntent: '编审责任与纠错反馈说明',
    indexable: true,
  },
];
