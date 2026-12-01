# ゲームニュース自動配信

毎朝のゲームニュース収集・フィルタリング・嗜好学習を行う自動配信パイプラインです。

## 概要と目的

- **主な役割:** ニュース記事の収集とスコアリング、Discord ボタン（興味あり / 興味なし）による嗜好フィードバックの KV 保存
- **構成要素:** Cloudflare Cron Triggers / Cloudflare Workers / Dify / Cloudflare KV / Discord

## 処理フロー（たたき台）

```mermaid
flowchart TB
    Cron["毎朝の Cron 実行"] --> Worker["Pipeline Worker"]
    RSS["ゲームニュース RSS / フィード"] --> Worker
    Worker -->|"記事一覧・嗜好傾向"| Dify["Dify (スコアリング / 要約)"]
    Dify -->|"厳選記事・スコア"| Worker
    Worker -->|"記事カード + 興味あり/なしボタン"| Discord["Discord"]
    Discord -->|"ボタン操作"| Worker
    Worker -->|"フィードバック保存"| KV[("Cloudflare KV")]
```

## 設計メモ・今後追記したい項目

- 対象タイトルやジャンル（アクション・RPG・格ゲー・サンドボックスなど）の優先度設定
- KV に保存するフィードバックデータ構造と、次回スコアリングへの反映方法
- 重複配信の防止や要約フォーマットの工夫
