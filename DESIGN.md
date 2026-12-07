---
name: "PageAutoFlow"
version: "1.0.0"
description: "PageAutoFlow プロモーションサイトのデザインシステム定義。漆黒の背景と視認性の高いシアン・エメラルドの対比により、ローカルOCR・電子文書変換ツールの信頼感と洗練さを表現します。"
theme: "dark"
tokens:
  bg:
    dark: "#03050d"
    card: "rgba(10, 15, 30, 0.55)"
    card-border: "rgba(255, 255, 255, 0.08)"
    card-hover: "rgba(15, 23, 42, 0.75)"
  text:
    primary: "#f3f4f6"
    secondary: "#9ca3af"
    muted: "#6b7280"
  color:
    primary: "#06b6d4"
    secondary: "#8b5cf6"
    accent: "#10b981"
    success: "#10b981"
  gradient:
    hero: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #10b981 100%)"
    text: "linear-gradient(135deg, #22d3ee, #34d399)"
  font:
    heading: "'Outfit', 'Inter', 'BIZ UDPGothic', system-ui, sans-serif"
    body: "'Inter', 'BIZ UDPGothic', system-ui, sans-serif"
  header-height: "80px"
  transition:
    smooth: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
---

# PageAutoFlow デザインシステム

本ドキュメントは、PageAutoFlow プロモーションサイトにおけるビジュアルアイデンティティとデザインシステムの基準を規定します。
`scripts/sync-design-tokens.mjs` により、`tokens` 定義が `src/styles/tokens.css` へ自動同期されます。
