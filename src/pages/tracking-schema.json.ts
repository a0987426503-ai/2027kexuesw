import type { APIRoute } from 'astro';
import trackingTemplate from '@/data/seo-tracking-template.json';
import { ALL_ARTICLES } from '@/lib/articles';
import { CORE_PAGE_KEYWORD_MAP } from '@/lib/keyword-map';

export const GET: APIRoute = () => {
  const rows = [
    ...CORE_PAGE_KEYWORD_MAP.filter((m) => m.indexable).map((m) => ({
      path: m.path,
      pageType: m.pageType,
      primaryKeyword: m.primaryKeyword,
      secondaryKeywords: m.secondaryKeywords,
      tier: m.tier,
      clusterId: m.clusterId,
      ...trackingTemplate.defaultPendingBaseline,
    })),
    ...ALL_ARTICLES.map((a) => ({
      path: `/${a.hub}/${a.slug}/`,
      pageType: `article:${a.hub}`,
      primaryKeyword: a.primaryKeyword,
      secondaryKeywords: a.secondaryKeywords,
      tier: a.keywordTier,
      clusterId: a.clusterId,
      verifiedAt: a.verifiedAt,
      ...trackingTemplate.defaultPendingBaseline,
    })),
  ];

  return new Response(
    JSON.stringify(
      {
        schemaVersion: trackingTemplate.schemaVersion,
        project: trackingTemplate.project,
        note: trackingTemplate.note,
        totalTrackedTargets: rows.length,
        targets: rows,
      },
      null,
      2
    ) + '\n',
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    }
  );
};
