import type { FaqEntry, TopicClusterId } from '@/types/seo';

export const CORE_FAQ_REGISTRY: FaqEntry[] = [
  {
    id: 'faq-pending-verification',
    clusterId: 'cluster_provider_specs',
    question: '为什么 2027科学上网当前对 20 家品牌的延迟、速率标为“持续核验中”，AI 解锁标为“AI 兼容性观察中”？',
    answer:
      '不同城市和电信、联通、移动宽带在晚高峰的跨网表现差异显著。本站坚持不复制或虚构测速分数，仅将公开可核验的周期价格、流量规则、协议参数与最新官方优惠码设为已核；动态测速与跨网表现已列入后续体验观察（测试数据持续完善），待多地区真实探针采样完成再按时间戳补充。',
    targetKeywords: ['机场评测网站的数据真实性怎么判断', '2027科学上网推荐'],
    verifiedAt: '2026-12-10',
  },
  {
    id: 'faq-annual-total-vs-monthly-reset',
    clusterId: 'cluster_cost_decision',
    question: '96 元年付每月 60GB 和 99 元年付 70GB/年有什么本质区别？',
    answer:
      '前者属于 monthly_reset（每月重置 60GB，全年累计可用最高 720GB，折合 8 元/月），而 99 元 70GB/年属于 annual_total（一整年总额 70GB，均摊每月仅约 5.83GB，用完即止）。选购前务必核对周期重置属性。',
    targetKeywords: ['年付整年总量70GB和每月重置60GB区别', '96元年付机场每月60GB划算吗'],
    verifiedAt: '2026-12-10',
  },
  {
    id: 'faq-first-month-trial',
    clusterId: 'cluster_cost_decision',
    question: '新手初次选购科学上网套餐应该直接买年付还是先月付试线？',
    answer:
      '强烈建议先从 9.9 元至 25 元的最小月付档开启 7 天晚高峰实测，亲自确认本地网络连通率、常用客户端兼容性及退款售后条款后，再决定是否续费或搭配备用不限时流量包。',
    targetKeywords: ['为什么不建议新手上来就买机场年付', '首月试线7天验收清单与换线止损标准'],
    verifiedAt: '2026-12-10',
  },
  {
    id: 'faq-no-promo-code',
    clusterId: 'cluster_provider_specs',
    question: '部分品牌显示“暂无优惠码”是否会影响官网正常下单价格？',
    answer:
      '不会。在已核对的 20 家正式品牌中，12 家提供专属优惠码（如 HQ66、dly88、yjx888、sx0077 等），其余 8 家最新源清单暂无优惠码，通过站内 /go/ 通道跳转后均按服务商官网标准价结算，绝无额外加价。',
    targetKeywords: ['机场优惠码怎么用最划算'],
    verifiedAt: '2026-12-10',
  },
  {
    id: 'faq-desktop-ai-tun',
    clusterId: 'cluster_client_troubleshoot',
    question: '为什么浏览器能打开 ChatGPT，但 Cursor 或桌面端 AI 工具提示连不上？',
    answer:
      '许多桌面客户端与终端 CLI 工具默认不读取系统 HTTP 代理。需要在 Clash Verge Rev、FlClash 或 v2rayN 中安装服务模式（Service Mode）并启用 TUN 虚拟网卡，或为终端单独配置代理环境变量。',
    targetKeywords: ['ChatGPT网页能用但桌面客户端和Cursor连不上', '什么是TUN虚拟网卡模式和系统代理区别'],
    verifiedAt: '2026-12-10',
  },
];

export function getFaqsByCluster(clusterId: TopicClusterId): FaqEntry[] {
  return CORE_FAQ_REGISTRY.filter((item) => item.clusterId === clusterId);
}
