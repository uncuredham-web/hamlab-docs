# 通知・タスク連携「はまらむさん」

**Ham + Alarm** に由来する、定期通知・リマインダー・タスク連携ボットです。

## 概要と目的

- **主な役割:** 定期スケジュール通知、Google Tasks 連携、Discord ボタンによる完了・操作処理、ストレッチ達成時のご褒美メッセージ配信
- **構成要素:** Cloudflare Cron Triggers / Cloudflare Workers / Google Tasks API / Discord Bot API / KV（`CHAT_MEMORY`）/ RSS Feeds

## 処理フロー

```mermaid
flowchart LR
    subgraph iPhone["iPhone"]
        direction TB
        Health["ヘルスケア"]
        Shortcut["ショートカット"]
        Health --> Shortcut
    end

    Worker["workers"]

    subgraph Dify["Dify"]
        direction TB
        Route["ルート進行"]
        Guide["AI観光ガイド"]
        Route --> Guide
    end

    Discord["Discord"]

    Shortcut -->|"歩数 Webhook"| Worker
    Worker -->|"進行・ガイド生成依頼"| Route
    Guide -->|"ガイド配信"| Discord
```

## ストレッチご褒美の仕組み（Dify 削減対応）

Dify Cloud の利用制限（50 RPM / 月間 500 App Runs）に対応するため、ストレッチ達成時のご褒美生成は Dify を使わず Cloudflare Workers（`handleTasks.ts`）側で完結させる構成にしています（App Runs 消費 0 回）。

- **直近2時間の未通知ニュースを優先:** ストレッチ通知時に RSS フィードを取得し、現在時刻から2時間以内かつ `NEWS_SEEN_IDS` に含まれない未通知記事から1件を選定して整形・保存します。
- **該当なし時は旅レポ文面へフォールバック:** 直近2時間に未通知記事がない場合は、KV（`HEALTH_TRAVEL_STATE`）の現在地・ルート進行状況・残り距離・周辺メモを使ったローカル文面を生成します。
- **直接 API 連携の方針:** カレンダーや Todo の参照・追加など定型操作も、制限やレイテンシを抑えるために外部ワークフローを介さず API を直接叩く設計を基本とします。

## 設計メモ・今後追記したい項目

- 通知スケジュール（朝7時の日次タスク登録・集計、ストレッチ通知など時間帯ごとの役割分担）
- Discord ボタン押下時のアクション定義（完了・スキップ・ご褒美表示など）
- Google Tasks との同期仕様や OAuth トークン・スコープ管理のポイント
- Google Calendar / Tasks 直接操作コマンドの追加仕様

## 更新履歴

- **2026-12**: Dify 呼び出し削減のため、ストレッチご褒美の生成を Cloudflare Workers へ移管（直近2時間の未通知ニュース＋旅レポ文面フォールバックに変更）