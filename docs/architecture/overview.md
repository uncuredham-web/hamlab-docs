# はむラボ 全体アーキテクチャ

はむラボは、**Cloudflare Workers** をエッジ実行基盤とし、**Dify**（AI 対話・RAG・ワークフロー）、**Cloudflare KV**（状態・嗜好・キャッシュ保存）、**Discord**（スラッシュコマンド・モーダル・ボタン UI・Webhook 通知）、および **Google Calendar / Tasks API** を組み合わせて構成された個人開発エコシステムです。

## システム構成図

```mermaid
flowchart TB
    subgraph Clients["クライアント / 外部トリガー"]
        Discord["Discord (Bot / コマンド / モーダル / ボタン / Webhook)"]
        Cron["Cron Triggers (定期スケジュール)"]
        Webhook["Webhook (iPhone 歩数・外部通知)"]
    end

    subgraph Edge["Cloudflare エッジ基盤"]
        Workers["Cloudflare Workers (TypeScript)"]
        KV[("Cloudflare KV (記憶・嗜好・状態)")]
    end

    subgraph AI_Ext["AI 基盤・外部サービス"]
        Dify["Dify (LLM / RAG / ワークフロー)"]
        Google["Google Calendar / Google Tasks / 外部 API"]
    end

    Discord <-->|Interactions / Webhook| Workers
    Cron -->|Scheduled Events| Workers
    Webhook -->|HTTP POST| Workers
    Workers <-->|Read / Write| KV
    Workers <-->|API / Workflow| Dify
    Workers <-->|直接 API 連携| Google
```

## 主要コンポーネントと役割

| 領域 | 主な技術・サービス | 役割 |
| :--- | :--- | :--- |
| エッジ実行基盤 | Cloudflare Workers (TypeScript) | Discord Interaction の署名検証・モーダル/ボタン応答、Webhook 受信、Cron 定期実行、各 API の集約 |
| データストア | Cloudflare KV | 会話コンテキスト、ボタン操作のフィードバック嗜好、ストレッチご褒美や旅行進捗などの状態保存 |
| AI / RAG | Dify | 「はまいさん」の対話・要約・RAG 参照や、ニューススコアリング・案内文生成など AI 処理を担当 |
| ユーザー接点 | Discord | スラッシュコマンド・モーダル入力・ボタン操作、Webhook による朝ブリーフィングや夜天気などの定期通知受信 |
| 外部連携 | Google Calendar / Google Tasks / Webhook / 各種 API | 定型的な予定登録・Todo 登録/全件確認の直接 API 実行、天気予報取得、iPhone 歩数データ取り込み |

## データと処理の流れ

1. **イベント受信:** Discord のスラッシュコマンド・ボタン・モーダル送信、Cron スケジュール、または外部 Webhook が Cloudflare Workers に届きます。
2. **状態・文脈の取得:** Workers が Cloudflare KV から必要な状態や過去の嗜好・コンテキストを読み出します。
3. **直接 API 連携または AI 処理:** 予定・タスクの登録/確認や定期通知などの定型処理は外部 API を直接呼び出し、対話や要約・ガイド生成などが必要な処理は Dify と連携します。
4. **結果の反映と保存:** 生成された応答や通知を Discord へ返し、更新された状態やフィードバックを Cloudflare KV に保存します。

## 各サブシステムへのリンク

- [AI秘書「はまいさん」](./hamai-bot)
- [通知・タスク連携「はまらむさん」](./hamalarm-cron)
- [ゲームニュース自動配信](./game-news)
- [ゴーレムバトル](../works/golem-project)
- [歩数連動旅行「旅レポ」](../works/tabirepo)

## 更新履歴

- **2026-12**: `/menu` 経由の Google Calendar / Google Tasks 直接連携、および定期通知・Todo 全件取得への整理を全体構成図と役割表に反映