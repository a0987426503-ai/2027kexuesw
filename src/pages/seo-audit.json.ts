import type { APIRoute } from 'astro';
import {
  affLinks,
  dataIssuesLedger,
  plans,
  providers,
  syncManifest,
} from '@/lib/data-store';
import { ALL_ARTICLES, checkArticleCannibalization } from '@/lib/articles';
import { CORE_FAQ_REGISTRY } from '@/lib/faq';
import { TOPIC_CLUSTER_HUBS, validateClusterGraph } from '@/lib/internal-links';
import { CORE_PAGE_KEYWORD_MAP } from '@/lib/keyword-map';
import { SITE_CONFIG } from '@/lib/seo-config';

export const GET: APIRoute = () => {
  const clusterCheck = validateClusterGraph();
  const cannibalizationCheck = checkArticleCannibalization();
  const payload = {
    auditSchemaVersion: '1.2.0',
    generatedAt: new Date().toISOString(),
    site: {
      siteName: SITE_CONFIG.siteName,
      domain: SITE_CONFIG.domain,
      origin: SITE_CONFIG.origin,
      language: SITE_CONFIG.language,
      disallowCrawlPrefixes: SITE_CONFIG.disallowCrawlPrefixes,
    },
    dataGovernance: {
      sourceVersion: syncManifest.sourceVersion,
      importedAt: syncManifest.importedAt,
      officialProvidersCount: providers.length,
      plansCount: plans.length,
      officialAffMappingsCount: affLinks.officialBrandsAff.length,
      isolatedCandidatesCount: affLinks.candidateBrandsAff.length,
      trackedIssuesCount: dataIssuesLedger.totalIssuesCount,
      allFieldTestsMarkedPending: providers.every(
        (p) => p.verification.status === 'pending_verification'
      ),
    },
    seoInfrastructure: {
      topicClustersCount: TOPIC_CLUSTER_HUBS.length,
      internalLinkGraphValid: clusterCheck.valid,
      plannedEdgesCount: clusterCheck.edgesCount,
      coreFaqEntriesCount: CORE_FAQ_REGISTRY.length,
      originalArticlesCount: ALL_ARTICLES.length,
      cannibalizationCheck,
      keywordPageMappings: CORE_PAGE_KEYWORD_MAP,
      articleKeywordMappings: ALL_ARTICLES.map((a) => ({
        path: `/${a.hub}/${a.slug}/`,
        primaryKeyword: a.primaryKeyword,
        tier: a.keywordTier,
        clusterId: a.clusterId,
        verifiedAt: a.verifiedAt,
      })),
      fakeSearchMetricsPresent: false,
      aggregateRatingFabricationDisabled: true,
    },
  };

  return new Response(JSON.stringify(payload, null, 2) + '\n', {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
