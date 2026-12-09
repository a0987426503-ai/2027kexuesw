import type { InternalLinkEdge, TopicClusterHub, TopicClusterId } from '@/types/seo';

export const TOPIC_CLUSTER_HUBS: TopicClusterHub[] = [
  {
    id: 'cluster_provider_specs',
    label: '20 家品牌参数与优惠核验',
    hubPath: '/providers/',
    summary: '20 家正式品牌公开参数检索、独立品牌详情页、3 家候选观察区隔离及官方优惠码核验。',
    coreKeywords: ['2027科学上网推荐', '20家主流机场参数核对', '机场优惠码怎么用最划算'],
  },
  {
    id: 'cluster_cost_decision',
    label: '套餐筛选、对比与单 GB 算价',
    hubPath: '/compare/',
    summary: '57 条套餐按周期/价格/流量筛选对比，严格区分每月重置、整年总量与一次性买断包。',
    coreKeywords: ['2027靠谱机场品牌对比', '机场单GB流量价格怎么计算', '年付整年总量70GB和每月重置60GB区别'],
  },
  {
    id: 'cluster_protocol_ai',
    label: '单 GB 成本精算与计费陷阱',
    hubPath: '/calculator/',
    summary: '公开透明的公式化单 GB 成本测算工具，标注区间流量保守估算与动态定价限制边界。',
    coreKeywords: ['科学上网一个月多少钱合理', '96元年付机场每月60GB划算吗'],
  },
  {
    id: 'cluster_client_troubleshoot',
    label: '官方优惠码与安全中转核验',
    hubPath: '/deals/',
    summary: '统一读取最新 AFF 清单优惠码，明确披露无码品牌并经由站内 /go/ 安全跳转与商业披露。',
    coreKeywords: ['机场优惠码怎么用最划算'],
  },
];

export const PLANNED_INTERNAL_LINKS: InternalLinkEdge[] = [
  {
    fromPath: '/',
    toPath: '/providers/huanqiuti/',
    anchorText: '旗舰推荐品牌：环球梯完整档案与优惠码核验',
    clusterId: 'cluster_provider_specs',
    relation: 'hub_to_spoke',
  },
  {
    fromPath: '/providers/',
    toPath: '/providers/huanqiuti/',
    anchorText: '首位旗舰推荐品牌：环球梯（huanqiuti）',
    clusterId: 'cluster_provider_specs',
    relation: 'hub_to_spoke',
  },
  {
    fromPath: '/providers/huanqiuti/',
    toPath: '/guides/huanqiuti-buying-and-plan-guide/',
    anchorText: '环球梯购买指南与 19元月付/96元年付对比',
    clusterId: 'cluster_cost_decision',
    relation: 'cross_cluster',
  },
  {
    fromPath: '/providers/huanqiuti/',
    toPath: '/clients/huanqiuti-setup-and-client-tutorial/',
    anchorText: '环球梯使用教程与全平台客户端配置指南',
    clusterId: 'cluster_client_troubleshoot',
    relation: 'cross_cluster',
  },
  {
    fromPath: '/',
    toPath: '/providers/',
    anchorText: '进入 20 家正式品牌数据库',
    clusterId: 'cluster_provider_specs',
    relation: 'hub_to_spoke',
  },
  {
    fromPath: '/',
    toPath: '/compare/',
    anchorText: '筛选并横向对比 57 条套餐',
    clusterId: 'cluster_cost_decision',
    relation: 'hub_to_spoke',
  },
  {
    fromPath: '/',
    toPath: '/calculator/',
    anchorText: '使用单 GB 成本精算器',
    clusterId: 'cluster_protocol_ai',
    relation: 'hub_to_spoke',
  },
  {
    fromPath: '/',
    toPath: '/deals/',
    anchorText: '核验 20 家最新优惠码与官方直达入口',
    clusterId: 'cluster_client_troubleshoot',
    relation: 'hub_to_spoke',
  },
  {
    fromPath: '/providers/',
    toPath: '/compare/',
    anchorText: '多品牌套餐横向对比工作台',
    clusterId: 'cluster_cost_decision',
    relation: 'cross_cluster',
  },
  {
    fromPath: '/compare/',
    toPath: '/calculator/',
    anchorText: '用单 GB 计算器核算实际年均成本',
    clusterId: 'cluster_protocol_ai',
    relation: 'cross_cluster',
  },
  {
    fromPath: '/calculator/',
    toPath: '/deals/',
    anchorText: '查看当前有效优惠码降低首购门槛',
    clusterId: 'cluster_client_troubleshoot',
    relation: 'cross_cluster',
  },
];

export function validateClusterGraph(): {
  valid: boolean;
  hubsCount: number;
  edgesCount: number;
  unknownClusterEdges: InternalLinkEdge[];
} {
  const hubIds = new Set<TopicClusterId>(TOPIC_CLUSTER_HUBS.map((h) => h.id));
  const unknownClusterEdges = PLANNED_INTERNAL_LINKS.filter((e) => !hubIds.has(e.clusterId));
  return {
    valid: unknownClusterEdges.length === 0,
    hubsCount: TOPIC_CLUSTER_HUBS.length,
    edgesCount: PLANNED_INTERNAL_LINKS.length,
    unknownClusterEdges,
  };
}
