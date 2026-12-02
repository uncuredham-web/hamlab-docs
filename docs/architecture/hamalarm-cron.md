# 通知・タスク連携「はまらむさん」

**Ham + Alarm** に由来する、定期通知・リマインダー・タスク連携ボットです。

## 概要と目的

- **主な役割:** 朝ブリーフィング（天気・傘/洗濯コメント・ストレッチ集計/登録・1週間予定・未完了Todo全件）および夜の天気通知の配信、Google Tasks / Google Calendar API 連携
- **構成要素:** Cloudflare Cron Triggers / Cloudflare Workers / Google Tasks API / Google Calendar API / WeatherAPI / Discord Webhook API

## 処理フロー

```mermaid
flowchart LR
    Cron["Cloudflare Cron Triggers"] --> Worker["Workers (morningBriefing.ts / weather.ts)"]
    Weather["WeatherAPI (12時間予報)"] --> Worker
    GTasks["Google Tasks API (ストレッチ・未完了Todo)"] <--> Worker
    GCal["Google Calendar API (直近1週間予定)"] --> Worker
    Worker -->|"Webhook 送信（はまらむさん）"| Discord["Discord"]
```

## 最新の構成・運用ルール

- **Dify 排除と直接 API 連携:** Dify や Discord インタラクティブボタンは使わず、Cloudflare Workers から各 API（WeatherAPI・Google Tasks API・Google Calendar API）を直接呼び出し、`DISCORD_WEBHOOK_URL` へ投稿する純粋な構成に一本化しています。
- **朝ブリーフィング（`morningBriefing.ts`）と夜の天気通知（`weather.ts`）の体裁統一:**
  - 挨拶文（朝・夜それぞれの日付/曜日入り案内）と先頭メッセージのみのユーザーメンション（`allowed_mentions` 制御）を採用しています。
  - 天気予報は固定幅テーブル（```` ```text ````）と降水確率連動の絵文字（`getWeatherEmoji`）で整形し、表の直下に傘・洗濯/部屋干しコメントを配置しています。
- **Google Tasks の扱いと運用ルール:**
  - ストレッチリスト（`STRETCH_LIST_ID`）は前日未達成分の整理と当日（09:00〜23:00）の登録を行い、通常 Todo 一覧からは除外します。
  - 「マイタスク」「デフォルトリスト」などの既定リストは `[リスト名]` 接頭辞を省略し、それ以外のリストは `[リスト名]` を付与します。
  - Google Tasks API の `due` には開始日側の値が反映される挙動を踏まえ、「タスクの開始日に実際の期限を入力する」運用としています。
  - 未完了 Todo は期間制限を設けず全件取得し、期限超過・本日期限・3日以内・それ以降（日付順）・期限なしの順で整形して配信します。
- **Cron スケジュール整理:** 朝ブリーフィング（UTC `22:00` ＝ JST `07:00`）や夜の天気通知（UTC `11:00` ＝ JST `20:00`）などの役割を整理し、重複発火を防ぐ構成にしています。

## 設計メモ・今後追記したい項目

- 本番反映前のテスト用エンドポイント（`/test-morning` など）の整理と Cron 間隔の最終確認
- 長文分割時のチャンク境界（1900文字上限・コードブロック維持）の運用確認
- Google OAuth リフレッシュトークンの更新手順やエラー通知の強化

## 更新履歴

- **2026-12**: ストレッチご褒美の生成を Cloudflare Workers へ移管（直近2時間の未通知ニュース＋旅レポ文面フォールバックに変更）
- **2026-12**: `morningBriefing.ts` と `weather.ts` を Dify・ボタン非依存の Discord Webhook 構成へ一本化。挨拶文の追加、固定幅天気テーブルとコメント順の統一、デフォルトリスト接頭辞の省略、Todo の全件取得化、および「開始日に期限を入力する」運用に合わせてドキュメントを更新