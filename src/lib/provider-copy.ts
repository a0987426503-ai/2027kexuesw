import type { ProviderRecord } from '@/types/data';
import { getPlansForProvider, resolveVerifiedPromoCode } from '@/lib/data-store';

/**
 * 前台状态展示文案映射器（严格保留原始 JSON 中 `待验证` 治理字段不变）：
 * 将原始治理字段统一转化为温和、积极、准确的前台表达，严禁将未实测项标为“已验证/优秀/稳定/推荐”。
 */
export function formatVerificationLabel(rawValue: string): string {
  if (rawValue === '待验证') return '持续核验中';
  return rawValue;
}

export function formatLineVerificationLabel(rawValue: string): string {
  if (rawValue === '待验证') return '线路资料整理中';
  return rawValue;
}

export function formatAiCompatibilityLabel(rawValue: string): string {
  if (rawValue === '待验证') return 'AI 兼容性观察中';
  return rawValue;
}

/**
 * 基于已核验的结构化参数生成 100% 原创、中立且无历史错码残留的品牌技术档案摘要。
 * 绝不引用 upstream rawHighlightSummary，绝不硬编码或虚构测速数字。
 */
export function buildNeutralProviderSummary(provider: ProviderRecord): string {
  const brandPlans = getPlansForProvider(provider.id);
  const verifiedCode = resolveVerifiedPromoCode(provider.id);
  const promoText = verifiedCode
    ? `当前核验可用优惠码为 ${verifiedCode}`
    : '当前最新核验清单未提供专属优惠码（按官网标准价格结算）';

  if (provider.id === 'shanyue') {
    return `${provider.name}（${provider.launchedYear} 年起收录）标注为“${provider.lineTypeRaw}”，支持 ${provider.protocols.join('/')} 兼容协议。该品牌未设置固定静态套餐，采用官网实时动态弹性定价机制；${promoText}。本地晚高峰速率与线路体验已纳入后续体验观察（持续核验中），AI 兼容性观察中。`;
  }

  const hasAnnualTotal = brandPlans.some((p) => p.dataPeriod === 'annual_total');
  const hasOneTime = brandPlans.some((p) => p.period === 'one_time');
  const hasRangeNote = brandPlans.some((p) => p.name.includes('~'));

  const extraNotes: string[] = [];
  if (hasAnnualTotal) {
    extraNotes.push('注意其年付方案属于整年总量配额（annual_total），而非每月重置');
  }
  if (hasOneTime) {
    extraNotes.push('提供一次性不限时流量包，可纳入低频备用对比');
  }
  if (hasRangeNote) {
    extraNotes.push('其标称流量为区间值（30～50GB），精算时按下限 30GB 保守估算');
  }

  const extraClause = extraNotes.length > 0 ? `；${extraNotes.join('，')}` : '';

  return `${provider.name}（${provider.launchedYear} 年起运营）标称线路架构为 ${provider.lineTypeRaw}，支持 ${provider.protocols.join('/')} 协议，当前收录 ${brandPlans.length} 条周期套餐（最低月付参考 ¥${provider.minMonthlyPrice}）${extraClause}。${promoText}。动态速率与实际线路处于持续核验中，AI 兼容性观察中，建议先以最小月付档按 7 天验收清单自测。`;
}
