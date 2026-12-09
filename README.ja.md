# 偶数アルファベット上の次数 4 可向き系列の厳密最大周期 (`OS_k(4)`)

**Yusuke Saito** · 2026年12月9日 · 未査読プレプリント

[論文 (PDF)](paper/main.pdf) · [English README](README.md) · [証明全文](PROOF.md) · [定理と信頼境界](STATEMENTS.md) · [一次資料](SOURCES.md)

Mitchell & Wild (`arXiv:2507.02526`, *Acta Informatica* 63, 2026; `arXiv:2603.18646v2`, 2026年8月) において未解決であった、すべての偶数アルファベットサイズ $k \ge 4$ に対する次数 $n = 4$ の可向き系列 $\mathrm{OS}_k(4)$ の厳密最大周期を決定・構成しました。

![OS_k(4) 概念図](figures/diagram.svg)

## 主定理

すべての偶数 $k \ge 4$ に対して、$k$ 文字アルファベット上の次数 $4$ 可向き系列の最大周期は次で厳密に与えられる：

$$\max |\mathrm{OS}_k(4)| = \frac{k^4 - 2k^2 - 3k}{2}.$$

| アルファベットサイズ $k$ | 従来の下界 | 従来の上界 | **厳密最大周期（本証明）** | 除外ペア数 |
| :---: | :---: | :---: | :---: | :---: |
| $4$ | $88$ | $112$ | **$106$** | $14$ |
| $6$ | $552$ | $612$ | **$603$** | $27$ |
| $8$ | $1872$ | $1984$ | **$1972$** | $44$ |
| $10$ | 未決定 | 未決定 | **$4885$** | $65$ |

## 検証方法

外部依存ゼロの Node.js ($\ge 22$) で即座に検証できます：

```bash
node figures/draw.mjs
node verify.mjs
```

## ファイル構成

- [`PROOF.md`](PROOF.md) — 上界のポテンシャル証明とオイラー・リフト構成法の完全証明
- [`STATEMENTS.md`](STATEMENTS.md) — 定理の形式記述と信頼境界（Trust Boundaries）
- [`SOURCES.md`](SOURCES.md) — 一次情報源と 2026-12-08 時点の新規性監査記録
- [`paper/main.tex`](paper/main.tex) — 投稿形式 LaTeX 論文
- [`verify.mjs`](verify.mjs) — $k=4, 6, 8, 10$ の厳密系列構成・全ウィンドウ重複検査スクリプト

## 注意事項

本研究成果は査読前プレプリントであり、AI支援のもとで導出・検証されています。詳細は [`SOURCES.md`](SOURCES.md) および [`STATEMENTS.md`](STATEMENTS.md) を参照してください。
