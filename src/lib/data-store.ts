import providersRaw from '@/data/providers.json';
import plansRaw from '@/data/plans.json';
import affLinksRaw from '@/data/aff-links.json';
import issuesLedgerRaw from '@/data/data-issues-ledger.json';
import syncManifestRaw from '@/data/sync-manifest.json';
import type {
  AffLinksStore,
  DataIssuesLedger,
  OfficialAffMapping,
  PlanRecord,
  ProviderRecord,
  SyncManifest,
} from '@/types/data';

export const providers = providersRaw as ProviderRecord[];
export const plans = plansRaw as PlanRecord[];
export const affLinks = affLinksRaw as AffLinksStore;
export const dataIssuesLedger = issuesLedgerRaw as DataIssuesLedger;
export const syncManifest = syncManifestRaw as SyncManifest;

export const FLAGSHIP_BRAND_ID = 'huanqiuti' as const;

export function isFlagshipBrand(brandId: string): boolean {
  return brandId === FLAGSHIP_BRAND_ID;
}

export function sortProvidersWithFlagshipFirst(list: ProviderRecord[]): ProviderRecord[] {
  return [...list].sort((a, b) => {
    if (a.id === FLAGSHIP_BRAND_ID && b.id !== FLAGSHIP_BRAND_ID) return -1;
    if (b.id === FLAGSHIP_BRAND_ID && a.id !== FLAGSHIP_BRAND_ID) return 1;
    return a.rankReference - b.rankReference;
  });
}

export function sortPlansWithFlagshipFirst<T extends { brandId: string }>(list: T[]): T[] {
  return list
    .map((item, idx) => ({ item, idx }))
    .sort((a, b) => {
      const aFlag = a.item.brandId === FLAGSHIP_BRAND_ID ? 0 : 1;
      const bFlag = b.item.brandId === FLAGSHIP_BRAND_ID ? 0 : 1;
      if (aFlag !== bFlag) return aFlag - bFlag;
      return a.idx - b.idx;
    })
    .map((x) => x.item);
}

export function sortAffWithFlagshipFirst<T extends { brandId: string }>(list: T[]): T[] {
  return sortPlansWithFlagshipFirst(list);
}

const providerById = new Map<string, ProviderRecord>(providers.map((p) => [p.id, p]));
const affByBrandId = new Map<string, OfficialAffMapping>(
  affLinks.officialBrandsAff.map((a) => [a.brandId, a])
);

export function getProviderById(id: string): ProviderRecord | undefined {
  return providerById.get(id);
}

export function getPlansForProvider(brandId: string): PlanRecord[] {
  return plans.filter((p) => p.brandId === brandId);
}

export function getOfficialAffForProvider(brandId: string): OfficialAffMapping | undefined {
  return affByBrandId.get(brandId);
}

/**
 * 唯一可信优惠码读取器：强制优先从最新确认的 aff-links.json 读取，
 * 避免正文或简介残留历史过期码（如 dly888 / xs0077）。
 */
export function resolveVerifiedPromoCode(brandId: string): string | null {
  const aff = affByBrandId.get(brandId);
  if (aff) return aff.discountCode;
  return providerById.get(brandId)?.discountCode ?? null;
}

/**
 * 精确计算单 GB 成本（CNY/GB），严格区分 monthly_reset、annual_total 与 lifetime_quota。
 */
export function computePlanCostPerGb(plan: PlanRecord): {
  perGbCny: number;
  effectiveMonthlyPriceCny: number | null;
  totalCycleGb: number;
  quotaLabel: string;
} {
  if (plan.period === 'month') {
    return {
      perGbCny: Number((plan.price / plan.dataGb).toFixed(3)),
      effectiveMonthlyPriceCny: plan.price,
      totalCycleGb: plan.dataGb,
      quotaLabel: `${plan.dataGb} GB / 月（每月重置）`,
    };
  }
  if (plan.period === 'year' && plan.dataPeriod === 'annual_total') {
    return {
      perGbCny: Number((plan.price / plan.dataGb).toFixed(3)),
      effectiveMonthlyPriceCny: Number((plan.price / 12).toFixed(2)),
      totalCycleGb: plan.dataGb,
      quotaLabel: `${plan.dataGb} GB / 整年总量（非每月重置）`,
    };
  }
  if (plan.period === 'year') {
    const annualGb = plan.dataGb * 12;
    return {
      perGbCny: Number((plan.price / annualGb).toFixed(3)),
      effectiveMonthlyPriceCny: Number((plan.price / 12).toFixed(2)),
      totalCycleGb: annualGb,
      quotaLabel: `${plan.dataGb} GB / 月（年付每月重置）`,
    };
  }
  return {
    perGbCny: Number((plan.price / plan.dataGb).toFixed(3)),
    effectiveMonthlyPriceCny: null,
    totalCycleGb: plan.dataGb,
    quotaLabel: `${plan.dataGb} GB / 一次性不限时`,
  };
}
