# 通知・タスク連携「はまらむさん」

**Ham + Alarm** に由来する、定期通知・リマインダー・タスク連携ボットです。

## 概要と目的

- **主な役割:** 定期スケジュール通知、Google Tasks 連携、Discord ボタンによる完了・操作処理
- **構成要素:** Cloudflare Cron Triggers / Cloudflare Workers / Google Tasks API / Discord Bot API

## 処理フロー（たたき台）

```mermaid
flowchart LR
    Cron["Cloudflare Cron Triggers"] --> Worker["Workers (通知・連携処理)"]
    GTasks["Google Tasks API"] <--> Worker
    Worker -->|"通知 + ボタン送信"| Discord["Discord"]
    Discord -->|"ボタン押下 (Interaction)"| Worker
    Worker -->|"完了反映 / 状態更新"| GTasks
```

## 設計メモ・今後追記したい項目

- 通知スケジュール（朝・昼・夜など時間帯ごとの役割分担）
- Discord ボタン押下時のアクション定義（完了・延期・スキップなど）
- Google Tasks との同期仕様や認証管理のポイント
