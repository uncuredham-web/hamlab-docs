# AI秘書「はまいさん」

Dify RAG・対話と Cloudflare KV、さらに Google Tasks API / Google Calendar API の直接操作メニュー（`/menu`）を組み合わせた、Discord 上の対話・長期記憶・予定/タスク管理アシスタント基盤です。

## 概要と目的

- **主な役割:** 雑談・相談対応、会話コンテキスト・長期記憶の参照/保存、`/menu` ボタン・モーダル経由での Google Calendar 予定登録・Google Tasks 登録・直近1週間予定＆未完了Todo（全件）の確認
- **構成要素:** Cloudflare Workers / Cloudflare KV（`CHAT_MEMORY`）/ Dify / Discord Bot API（Interactions・Modal・Webhook）/ Google Tasks API / Google Calendar API

## 処理フロー

```mermaid
sequenceDiagram
    participant User as Discord ユーザー
    participant Worker as Cloudflare Workers
    participant KV as Cloudflare KV
    participant Dify as Dify (Chat / RAG)
    participant Google as Google Calendar / Tasks API

    User->>Worker: /chat または /refresh 送信
    Worker->>KV: 会話ID (conv_*) 取得
    Worker->>Dify: 質問文・チャンネル文脈を送信
    Dify-->>Worker: 回答生成結果
    Worker->>KV: conversation_id 更新
    Worker-->>User: フォローアップ返信

    User->>Worker: /menu 送信
    Worker-->>User: 3ボタン表示 (予定登録 / タスク登録 / 確認)
    User->>Worker: ボタン押下 または モーダル送信
    Worker->>Google: 予定追加・タスク追加・直近1週間予定＆全件Todo取得
    Google-->>Worker: 処理結果
    Worker-->>User: 完了通知または一覧を返信
```

## 主なコマンドと操作

- **`/chat`・`/refresh`:** チャンネル/スレッド文脈を添えて Dify と対話し、`/refresh` で直近の文脈を要約して引き継ぎます。
- **`/menu`:** 「📅 予定登録」「✅ タスク登録」「📋 予定＆タスク確認」の3ボタンを表示します。
  - **予定登録・タスク登録:** モーダルフォーム（`MODAL_SUBMIT`）から入力を受け取り、Dify を通さず Google Calendar / Google Tasks API を直接呼び出して登録します（タスクは開始日入力欄を `due` として扱い、未指定時は JST 今日を補完）。
  - **予定＆タスク確認:** 直近1週間のカレンダー予定と、ストレッチリストを除く未完了タスク（全件・期限超過/本日/3日以内/期限なし順）をまとめて返します。

## 設計メモ・今後追記したい項目

- KV（`CHAT_MEMORY`）のキー設計（`conv_<channelId>` やニュース嗜好・ストレッチご褒美キーの扱い）
- Dify ナレッジベース（RAG）の更新ルールと検索精度の調整ポイント
- 応答速度や Dify 呼び出し回数を抑えるための直接 API 連携の活用範囲

## 更新履歴

- **2026-12**: `/menu` コマンドと3ボタン（予定登録・タスク登録・予定＆タスク確認）、および Google Tasks / Calendar 直接登録モーダル（`taskEventModal.ts`・`scheduleTodoCheck.ts`）を追加