export const languages = {
  en: 'English',
  ja: '日本語',
};

export const defaultLang = 'en';

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.demos': 'Demos',
    'nav.useCases': 'Use Cases',
    'nav.constraints': 'Constraints',
    'nav.docs': 'Docs',
    'nav.blog': 'Blog',
    'nav.download': 'GitHub',

    'hero.badge': 'Windows Local OCR & Document Conversion Utility',
    'hero.title': 'Turn E-Books and Scanned PDFs into Searchable, Readable Documents.',
    'hero.subtitle': 'Automate page turning, capture high-resolution pages, run OCR locally without uploading your data, and export to Markdown, Searchable PDF, or EPUB 3.0.',
    'hero.ctaTry': '1. Try with run.bat',
    'hero.ctaDocs': '2. Read Documentation',
    'hero.ctaGitHub': '3. View on GitHub →',

    'pillars.title': 'Three Core Capabilities',
    'pillars.subtitle': 'From automated capture to structured output and personal-use compliance support.',
    'pillars.p1.title': '1. Automated Capture & Local OCR',
    'pillars.p1.desc': '5-step guided setup, background browser control (CDP / WebDriver BiDi), automatic spread splitting, 8K pre-check, and local OCR without external server uploads.',
    'pillars.p2.title': '2. Output Formats Built for Reading & Search',
    'pillars.p2.desc': '2-stage layout analysis exports clean Markdown (with figures & QR links), Searchable PDF, lightweight A4 typeset PDF, or Reflowable / Fixed-Layout EPUB 3.0.',
    'pillars.p3.title': '3. Personal-Use Compliance Support',
    'pillars.p3.desc': 'Records local device ID, plaintext PC name, timestamp, simple signature, and zero-width steganography to help deter unauthorized sharing.',

    'demos.title': 'Workflow Video Demos',
    'demos.subtitle': 'See how PageAutoFlow handles resolution checks, spread splitting, automated capture, OCR, and tablet reading.',

    'constraints.title': 'Supported Environment & Constraints',
    'constraints.subtitle': 'Transparent specifications before you start.',

    'footer.desc': 'Convert e-books on PC screens and scanned PDFs into searchable, quotable, and re-readable digital documents locally.',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy & Local Processing',
    'footer.permissions': 'Permissions & Legal Notice',
  },
  ja: {
    'nav.home': 'ホーム',
    'nav.features': '主な機能',
    'nav.demos': 'デモ動画',
    'nav.useCases': '活用事例',
    'nav.constraints': '制約と環境',
    'nav.docs': 'ドキュメント',
    'nav.blog': 'ブログ',
    'nav.download': 'GitHub',

    'hero.badge': 'Windows向け ローカルOCR・電子文書変換アプリ',
    'hero.title': '電子書籍やスキャンPDFを、手作業なしで検索・再読できる文書へ。',
    'hero.subtitle': 'ページめくりと撮影を自動化し、ローカル環境で文字を読み取ります。外部サーバーへ本文を送信せず、Markdown・サーチャブルPDF・EPUB 3.0へ出力できます。',
    'hero.ctaTry': '1. 体験：run.bat で試す',
    'hero.ctaDocs': '2. 詳細確認：説明書を読む',
    'hero.ctaGitHub': '3. 導入：GitHub で入手 →',

    'pillars.title': 'このツールで解決できる3つのこと',
    'pillars.subtitle': '自動取り込みから読みやすい形式への変換、私的使用の順守支援までを一貫して行います。',
    'pillars.p1.title': '1. ページめくりを任せて本文と文字を自動で集める',
    'pillars.p1.desc': '5ステップの案内画面で対象を選ぶだけで開始。裏起動ブラウザ（CDP / WebDriver BiDi）や画面撮影、見開き左右分割、8K事前調査、ローカルOCRに対応します。',
    'pillars.p2.title': '2. 用途に合う形式で検索・再読できる文書へ整える',
    'pillars.p2.desc': '2段階の構造解析で見出し・表・図表・QRコードを整理。Markdown、サーチャブルPDF、軽量なA4組版PDF、EPUB 3.0（リフロー／固定レイアウト）へ変換します。',
    'pillars.p3.title': '3. 作成元を照合し、私的使用の範囲で安心して使う',
    'pillars.p3.desc': '端末ID・PC名（平文）・生成日時・簡易署名・ゼロ幅文字透かしをローカルで記録。PDFの編集制限や詳細設定からの作成元照合にも対応します。',

    'demos.title': '機能別デモ動画',
    'demos.subtitle': '解像度調査、見開き分割、自動取り込み、OCR変換、タブレット閲覧までの流れを確認できます。',

    'constraints.title': '対応環境と制約事項',
    'constraints.subtitle': '導入前に必ずご確認いただきたい動作条件と制限事項です。',

    'footer.desc': 'PC画面上の電子書籍やスキャンPDFを、手作業なしで検索・引用・再読できるデジタル文書へ変換するアプリ。',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'ローカル処理と記録項目',
    'footer.permissions': '利用範囲と権限について',
  },
} as const;

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function getLocalizedPath(path: string, lang: string) {
  const cleanPath = path.replace(/^\/|\/$/g, '');
  if (lang === defaultLang) {
    return cleanPath === '' ? '/' : `/${cleanPath}/`;
  }
  return `/${lang}/${cleanPath}/`.replace(/\/+/g, '/');
}
