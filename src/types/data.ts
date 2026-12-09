export type BillingPeriod = 'month' | 'year' | 'one_time';
export type QuotaResetMode = 'monthly_reset' | 'annual_total' | 'lifetime_quota';

export interface ProviderVerificationState {
  status: 'pending_verification' | 'verified';
  speedTest: string;
  stability: string;
  latency: string;
  streamingSupport: string;
  aiCompatibility: string;
}

export interface ProviderRecord {
  id: string;
  slug: string;
  rankReference: number;
  name: string;
  launchedYear: number;
  minMonthlyPrice: number;
  plansSummary: string;
  lineTypeRaw: string;
  lineCategory: string;
  protocolsRaw: string;
  protocols: string[];
  deviceLimitType: string;
  clientSupport: string;
  refundPolicy: string;
  dataUpdatedAt: string;
  rawHighlightSummary: string;
  affiliateUrl: string;
  affiliateCode: string;
  discountCode: string | null;
  historicalAffiliateUrl: string | null;
  historicalPromoCode: string | null;
  affiliateEnabled: boolean;
  affiliateStatus: string;
  verification: ProviderVerificationState;
}

export interface PlanRecord {
  id: string;
  brandId: string;
  name: string;
  period: BillingPeriod;
  price: number;
  currency: 'CNY';
  dataGb: number;
  dataPeriod: QuotaResetMode;
  isPrimaryMonthly: boolean;
  note: string;
  sourceStatus: string;
  verifiedAt: string | null;
}

export interface OfficialAffMapping {
  brandId: string;
  brandName: string;
  affiliateUrl: string;
  affiliateCode: string;
  discountCode: string | null;
  rawRecordIndex: number;
  allRawRecordIndices: number[];
  hasDuplicateRawRecord: boolean;
  historicalAffiliateUrl: string | null;
  historicalPromoCode: string | null;
  sourceVersion: string;
  importedAt: string;
}

export interface CandidateAffRecord {
  candidateId: string;
  brandName: string;
  affiliateUrl: string;
  affiliateCode: string;
  discountCode: string | null;
  rawRecordIndex: number;
  matchedOfficialBrandId: string | null;
  includedInOfficial20: boolean;
  sourceVersion: string;
  importedAt: string;
  status: string;
}

export interface AffLinksStore {
  sourceVersion: string;
  importedAt: string;
  officialBrandsCount: number;
  candidateBrandsCount: number;
  officialBrandsAff: OfficialAffMapping[];
  candidateBrandsAff: CandidateAffRecord[];
}

export interface DataIssueItem {
  issueId: string;
  severity: 'high' | 'medium' | 'low';
  category: string;
  brandId: string;
  brandName: string;
  preservedOriginalValues: Record<string, unknown>;
  affectedScope: string;
  recommendation: string;
  status: string;
}

export interface DataIssuesLedger {
  generatedAt: string;
  sourceVersion: string;
  totalIssuesCount: number;
  issues: DataIssueItem[];
}

export interface SyncManifest {
  schemaVersion: string;
  project: string;
  importMode: string;
  importedAt: string;
  sourceVersion: string;
  counts: {
    officialProviders: number;
    plansTotal: number;
    rawAffRecords: number;
    uniqueCandidateBrands: number;
    officialAffMappings: number;
    isolatedCandidateBrands: number;
    pendingFieldVerificationProviders: number;
    trackedIssues: number;
  };
  upstreamChecksums: Record<string, { fileName: string; sha256: string; bytes: number }>;
  localChecksums: Array<{ file: string; sha256: string; bytes: number }>;
}
