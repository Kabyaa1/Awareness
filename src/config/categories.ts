/** Supported identifiers for the five primary awareness categories. */
export type CategoryId =
  | 'educationLiteracy'
  | 'womensRights'
  | 'childRights'
  | 'environmentClimate'
  | 'civicRights';

/** Static metadata descriptor linking each awareness category to its route and artwork. */
export interface AwarenessCategorySpec {
  id: CategoryId;
  slug: string;
  indexLabel: string;
  imagePath: string;
  iconKey: 'book' | 'scale' | 'shield' | 'leaf' | 'landmark';
}

/** Ordered catalog of the five primary social awareness categories across Nepal. */
export const AWARENESS_CATEGORIES: readonly AwarenessCategorySpec[] = [
  {
    id: 'educationLiteracy',
    slug: 'education-literacy',
    indexLabel: '01',
    imagePath: '/src/assets/images/cat_education_literacy_1798090214009.jpg',
    iconKey: 'book',
  },
  {
    id: 'womensRights',
    slug: 'womens-rights',
    indexLabel: '02',
    imagePath: '/src/assets/images/cat_womens_rights_1798090214138.jpg',
    iconKey: 'scale',
  },
  {
    id: 'childRights',
    slug: 'child-rights',
    indexLabel: '03',
    imagePath: '/src/assets/images/cat_child_protection_1798090214479.jpg',
    iconKey: 'shield',
  },
  {
    id: 'environmentClimate',
    slug: 'environment-climate',
    indexLabel: '04',
    imagePath: '/src/assets/images/cat_environment_climate_1798090215320.jpg',
    iconKey: 'leaf',
  },
  {
    id: 'civicRights',
    slug: 'civic-rights',
    indexLabel: '05',
    imagePath: '/src/assets/images/cat_civic_rights_1798090215646.jpg',
    iconKey: 'landmark',
  },
];

/** Finds a category definition by its URL slug parameter. */
export function findCategoryBySlug(
  slug: string | undefined,
): AwarenessCategorySpec | undefined {
  if (!slug) {
    return undefined;
  }
  return AWARENESS_CATEGORIES.find((item) => item.slug === slug);
}
