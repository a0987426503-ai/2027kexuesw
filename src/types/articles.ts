import type { ContentFreshnessState, FaqEntry, KeywordTier, TopicClusterId } from '@/types/seo';

export type ArticleHub =
  | 'guides'
  | 'protocols'
  | 'clients'
  | 'security'
  | 'troubleshooting';

export type DynamicDataBlockType =
  | 'annual_comparison'
  | 'onetime_comparison'
  | 'entry_monthly'
  | 'heavy_quota'
  | 'line_protocol_matrix'
  | 'none';

export interface ArticleTableBlock {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  steps?: string[];
  codeBlock?: string;
  callout?: {
    tone: 'verify' | 'pending' | 'info';
    title: string;
    body: string;
  };
  table?: ArticleTableBlock;
  subSections?: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

export interface ArticleSourceRef {
  label: string;
  url: string;
  note: string;
}

export interface ArticleEntry {
  slug: string;
  hub: ArticleHub;
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  keywordTier: KeywordTier;
  clusterId: TopicClusterId;
  searchIntent: string;
  publishedAt: string;
  updatedAt: string;
  verifiedAt: string;
  verificationState: ContentFreshnessState;
  readingMinutes: number;
  summaryPoints: string[];
  dynamicDataBlock: DynamicDataBlockType;
  sections: ArticleSection[];
  faqs: FaqEntry[];
  sources: ArticleSourceRef[];
  relatedSlugs: string[];
}
