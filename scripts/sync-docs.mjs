import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

/**
 * 本体リポジトリ（../PageAutoFlow または ../KKOCR）を検出して
 * ドキュメントおよびメディアアセット（画像・動画）を同期する。
 */
function resolveSourceRoot() {
  const candidates = [
    path.resolve('../PageAutoFlow'),
    path.resolve('../KKOCR'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(dir)) return dir;
  }
  return null;
}

const DOC_MAPPINGS = [
  {
    src: 'README.md',
    slug: 'overview',
    title: 'PageAutoFlow 概要と導入ガイド',
    description: 'PC画面上の電子書籍やスキャンPDFを、手作業なしで検索・引用・再読できるデジタル文書へ変換するアプリの概要。',
  },
  {
    src: '操作説明書.md',
    slug: 'user-manual',
    title: '操作説明書（ユーザーマニュアル）',
    description: '画面図解付きのタスク指向操作ガイド。取り込み元の選択からPDF/EPUB出力、署名照合までの手順を解説します。',
  },
  {
    src: '機能説明書.md',
    slug: 'feature-spec',
    title: '機能説明書（技術仕様）',
    description: 'モジュール構成、2段階構造解析、ローカルOCR、セキュリティ・電子署名仕様などの技術ドキュメント。',
  },
  {
    src: '付録_仮想ディスプレイ活用ガイド.md',
    slug: 'virtual-display-guide',
    title: '付録：仮想ディスプレイ活用ガイド',
    description: '仮想ディスプレイを用いてバックグラウンドや高解像度環境で安定して撮影するための手順ガイド。',
  },
  {
    src: 'docs/swarm_e2e_case_study.md',
    slug: 'swarm-e2e-case-study',
    title: 'Swarm 活用事例：E2Eテスト自動化',
    description: '5種類の電子書籍・ドキュメントビューワを網羅した自動E2Eテスト基盤の構築事例。',
  },
];

function copyDirFiles(srcDir, destDir, exts) {
  if (!fs.existsSync(srcDir)) return 0;
  fs.mkdirSync(destDir, { recursive: true });
  let count = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (exts.includes(ext)) {
      fs.copyFileSync(path.join(srcDir, entry.name), path.join(destDir, entry.name));
      count++;
    }
  }
  return count;
}

export function syncDocs() {
  const sourceRoot = resolveSourceRoot();
  if (!sourceRoot) {
    console.warn('⚠️ 本体リポジトリ (../PageAutoFlow または ../KKOCR) が見つかりません。既存の同期済みファイルを使用します。');
    return;
  }

  const targetDocsJa = path.resolve('src/content/docs/ja');
  fs.mkdirSync(targetDocsJa, { recursive: true });

  // 1. Markdown ドキュメント同期
  let docCount = 0;
  for (const item of DOC_MAPPINGS) {
    const srcPath = path.join(sourceRoot, item.src);
    if (!fs.existsSync(srcPath)) continue;

    let content = fs.readFileSync(srcPath, 'utf-8');
    // 先頭の H1 をタイトルとして抽出・除去（レイアウト側で描画するため）
    let title = item.title;
    const h1Match = content.match(/^#\s+(.+)$/m);
    if (h1Match) {
      title = h1Match[1].trim();
      content = content.replace(/^#\s+.+$/m, '').trim();
    }

    // 相対画像パスを /docs/images/... へ正規化
    content = content
      .replace(/\]\((?:\.\/)?docs\/images\//g, '](/docs/images/')
      .replace(/\]\((?:\.\/)?images\//g, '](/docs/images/')
      .replace(/src="(?:\.\/)?docs\/images\//g, 'src="/docs/images/')
      .replace(/src="(?:\.\/)?images\//g, 'src="/docs/images/');

    const output = matter.stringify(content, {
      title,
      description: item.description,
    });
    fs.writeFileSync(path.join(targetDocsJa, `${item.slug}.md`), output, 'utf-8');
    docCount++;
  }

  // 2. 画像・動画アセット同期
  const imgCount = copyDirFiles(
    path.join(sourceRoot, 'docs/images'),
    path.resolve('public/docs/images'),
    ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif']
  );
  const videoCount = copyDirFiles(
    path.join(sourceRoot, 'docs'),
    path.resolve('public/docs'),
    ['.mp4', '.webm']
  );

  console.log(`✅ Synced ${docCount} docs, ${imgCount} images, ${videoCount} videos from ${path.basename(sourceRoot)}`);
}

import { fileURLToPath } from 'url';

const runDirectly = () => {
  try {
    const processPath = fs.realpathSync(process.argv[1]);
    const modulePath = fs.realpathSync(fileURLToPath(import.meta.url));
    return processPath === modulePath;
  } catch {
    return false;
  }
};

if (runDirectly()) {
  syncDocs();
}
