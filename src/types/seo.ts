export type KeywordTier = 'core_p0' | 'medium_p1' | 'longtail_p2';

export type TopicClusterId =
  | 'cluster_cost_decision'
  | 'cluster_provider_specs'
  | 'cluster_protocol_ai'
  | 'cluster_client_troubleshoot'
  | 'cluster_security_privacy';

export type ContentFreshnessState =
  | 'public_specs_verified'
  | 'pending_field_test'
  | 'needs_review';

export interface ContentLifecycleMeta {
  publishedAt: string;
  updatedAt: string;
  verifiedAt: string;
  verificationState: ContentFreshnessState;
  dataSourceVersion: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
  ogType?: 'website' | 'article';
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  keywordTier?: KeywordTier;
  clusterId?: TopicClusterId;
  lifecycle?: ContentLifecycleMeta;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqEntry {
  id: string;
  clusterId: TopicClusterId;
  question: string;
  answer: string;
  targetKeywords: string[];
  verifiedAt: string;
}

export interface TopicClusterHub {
  id: TopicClusterId;
  label: string;
  hubPath: string;
  summary: string;
  coreKeywords: string[];
}

export interface InternalLinkEdge {
  fromPath: string;
  toPath: string;
  anchorText: string;
  clusterId: TopicClusterId;
  relation: 'hub_to_spoke' | 'spoke_to_hub' | 'cross_cluster';
}
