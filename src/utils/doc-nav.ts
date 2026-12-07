export interface DocItem {
  slug: string;
  title: { en: string; ja: string };
}

export interface DocCategory {
  title: { en: string; ja: string };
  items: DocItem[];
}

export const docCategories: DocCategory[] = [
  {
    title: { en: 'Getting Started', ja: '導入・基本操作' },
    items: [
      { slug: 'overview', title: { en: 'Overview & Quick Start', ja: '概要と導入ガイド' } },
      { slug: 'user-manual', title: { en: 'User Manual (Illustrated)', ja: '操作説明書（図解付き）' } },
    ],
  },
  {
    title: { en: 'Technical & Appendix', ja: '技術仕様・応用ガイド' },
    items: [
      { slug: 'feature-spec', title: { en: 'Feature & Architecture Spec', ja: '機能説明書（技術仕様）' } },
      { slug: 'virtual-display-guide', title: { en: 'Virtual Display Guide', ja: '仮想ディスプレイ活用ガイド' } },
      { slug: 'swarm-e2e-case-study', title: { en: 'Swarm E2E Case Study', ja: 'Swarm E2E自動化事例' } },
    ],
  },
];
