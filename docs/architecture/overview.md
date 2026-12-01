# はむラボ 全体アーキテクチャ

はむラボは、**Cloudflare Workers** をエッジ実行基盤とし、**Dify**（AI ワークフロー・RAG）、**Cloudflare KV**（状態・嗜好・キャッシュ保存）、**Discord**（対話・通知・ボタン UI）を組み合わせて構成された個人開発エコシステムです。

## システム構成図

```mermaid
flowchart TB
    subgraph Clients["クライアント / 外部トリガー"]
        Discord["Discord (Bot / ボタン操作)"]
        Cron["Cron Triggers (定期スケジュール)"]
        Webhook["Webhook (iPhone 歩数・外部通知)"]
    end

    subgraph Edge["Cloudflare エッジ基盤"]
        Workers["Cloudflare Workers (TypeScript)"]
        KV[("Cloudflare KV (記憶・嗜好・状態)")]
    end

    subgraph AI_Ext["AI 基盤・外部サービス"]
        Dify["Dify (LLM / RAG / ワークフロー)"]
        GTasks["Google Tasks / 外部 API"]
    end

    Discord <-->|Interactions / Webhook| Workers
    Cron -->|Scheduled Events| Workers
    Webhook -->|HTTP POST| Workers
    Workers <-->|Read / Write| KV
    Workers <-->|API / Workflow| Dify
    Workers <-->|API 連携| GTasks
```

## 主要コンポーネントと役割

| 領域 | 主な技術・サービス | 役割 |
| :--- | :--- | :--- |
| エッジ実行基盤 | Cloudflare Workers (TypeScript) | Discord Interaction の署名検証・応答、Webhook 受信、Cron 定期実行、各 API の集約 |
| データストア | Cloudflare KV | 会話コンテキスト、ボタン操作のフィードバック嗜好、進捗や状態データの軽量保存 |
| AI / RAG | Dify | プロンプト／ワークフロー管理、ナレッジベース（RAG）検索、記事スコアリングや案内文生成 |
| ユーザー接点 | Discord | メッセージ対話、定期通知の受信、ボタン押下による完了・評価フィードバック |
| 外部連携 | Google Tasks / Webhook / 各種 API | タスク管理連携、iPhone 歩数データなどの外部イベント取り込み |

## データと処理の流れ

1. **イベント受信:** Discord のメッセージやボタン押下、Cron スケジュール、または外部 Webhook が Cloudflare Workers に届きます。
2. **状態・文脈の取得:** Workers が Cloudflare KV から必要な状態や過去の嗜好・コンテキストを読み出します。
3. **AI 処理・外部連携:** 必要に応じて Dify のワークフローや RAG を呼び出し、Google Tasks などの外部サービスと連携します。
4. **結果の反映と保存:** 生成された応答や通知を Discord へ返し、更新された状態やフィードバックを Cloudflare KV に保存します。

## 各サブシステムへのリンク

- [AI秘書「はまいさん」](./hamai-bot)
- [通知・タスク連携「はまらむさん」](./hamalarm-cron)
- [ゲームニュース自動配信](./game-news)
- [ゴーレムバトル (golem_project)](../works/golem-project)
- [歩数連動旅行「旅レポ」](../works/tabirepo)
