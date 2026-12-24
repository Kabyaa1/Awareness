import type {
  ArticleContentBlock,
  ContentArticleRecord,
} from '../../types/content';
import type { BilingualText } from '../../types/domain';
import { estimateReadingTime } from '../../utils/content';

export interface SampleArticleBlueprint {
  id: string;
  slug: string;
  categorySlug: string;
  tagSlugs: string[];
  authorName: string;
  isFeatured?: boolean;
  coverImagePath: string;
  coverImageAlt: BilingualText;
  publishedAt: string;
  en: {
    title: string;
    summary: string;
    blocks: ArticleContentBlock[];
  };
  ne: {
    title: string;
    summary: string;
    blocks: ArticleContentBlock[];
  };
}

/** Builds a normalized initial sample ContentArticleRecord with automatic reading-time calculation. */
export function buildSampleArticle(
  item: SampleArticleBlueprint,
): ContentArticleRecord {
  return {
    id: item.id,
    slug: item.slug,
    categorySlug: item.categorySlug,
    tagSlugs: item.tagSlugs,
    authorName: item.authorName,
    authorRole: {
      en: 'Initial Sample Content',
      ne: 'प्रारम्भिक नमूना सामग्री',
    },
    isFeatured: Boolean(item.isFeatured),
    coverImagePath: item.coverImagePath,
    coverImageAlt: item.coverImageAlt,
    status: 'published',
    publishedAt: item.publishedAt,
    isPreviewSample: true,
    isInitialSample: true,
    translations: {
      en: {
        locale: 'en',
        title: item.en.title,
        summary: item.en.summary,
        blocks: item.en.blocks,
        readingTimeMinutes: estimateReadingTime(item.en.blocks),
      },
      ne: {
        locale: 'ne',
        title: item.ne.title,
        summary: item.ne.summary,
        blocks: item.ne.blocks,
        readingTimeMinutes: estimateReadingTime(item.ne.blocks),
      },
    },
  };
}
