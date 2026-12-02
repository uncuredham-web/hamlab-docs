# 通知・タスク連携「はまらむさん」

「はまらむさん（Ham + Alarm）」は、Cloudflare Workers の Cron Triggers と Discord Webhook / ボタン操作を組み合わせ、朝ブリーフィング・夜天気通知・ストレッチ通知・ゲームニュース配信などを自動実行する通知基盤です。

## 概要と目的

- **主な役割:** 朝の予定＆未完了Todoブリーフィング、夜の天気予報（固定幅テーブル・降水対応絵文字・傘/洗濯コメント）、2時間おきのストレッチ通知とボタン操作、ニュース配信
- **構成要素:** Cloudflare Workers（Cron Triggers）/ Discord Webhook / Discord ボタン操作（`interactionHandler.ts`）/ Cloudflare KV（`CHAT_MEMORY`）/ Google Calendar API / Google Tasks API / 気象 API

## 主な通知・連携の整理

- **朝ブリーフィング・夜天気通知:** Dify 依存や不要なインタラクティブボタンを省き、Cloudflare Workers から直接 API を取得して Discord Webhook で送信する構成に統一しています。最初のメッセージでのみメンションを行い、夜天気では固定幅テーブル（` ```text `）と予報直下の傘・洗濯コメントで視認性を保ちます。
- **Google Tasks 連携:** 直近1か月の制限を外して未完了タスクを全件取得する方式に変更しています。タスクの「開始日」欄を実質的な期限（API の `due`）として扱う運用に合わせ、ストレッチリスト（`STRETCH_LIST_ID`）の除外やデフォルトリスト接頭辞の省略にも対応しています。
- **ストレッチ通知ボタン:** 達成・スキップボタン（`task_done_` / `task_skip_`）から Google Tasks の完了更新や KV ご褒美の消費を行います。

## 処理フロー

```mermaid
sequenceDiagram
    participant Cron as Cron Triggers
    participant Worker as Cloudflare Workers
    participant API as Google API / 気象・外部API
    participant KV as Cloudflare KV
    participant Discord as Discord (Webhook / ボタン)

    Cron->>Worker: scheduled イベント発火
    Worker->>API: カレンダー予定・全件Todo・天気などを取得
    API-->>Worker: 取得データ
    Worker->>Discord: Webhook で整形済み通知を送信

    Discord->>Worker: ボタン押下 (達成 / スキップ / ニュース評価)
    Worker->>KV: 状態・ご褒美・嗜好データを読み書き
    Worker-->>Discord: メッセージ更新 (type 7)
```

## 設計メモ・今後追記したい項目

- Cron スケジュールの重複整理と JST 実行タイミングの最終確認
- 固定幅テーブルの文字幅崩れを防ぐ表示フォーマットの維持
- ストレッチご褒美やニュースフィードバックの KV キー運用ルール

## 更新履歴

- **2026-12**: 朝ブリーフィング・夜天気通知を純粋な Cloudflare Workers ＋ Discord Webhook 実装に統一し、Todo を未完了全件取得へ変更
- **2026-12**: ストレッチ通知の達成時ご褒美を更新