# AI秘書「はまいさん」

Dify RAG と Cloudflare KV を連携させた、Discord 上の対話・長期記憶アシスタント基盤です。

## 概要と目的

- **主な役割:** 雑談・相談対応、文脈や長期記憶の参照
- **構成要素:** Cloudflare Workers / Cloudflare KV / Dify / Discord Bot API

## 処理フロー（たたき台）

```mermaid
sequenceDiagram
    participant User as Discord ユーザー
    participant Worker as Cloudflare Workers
    participant KV as Cloudflare KV
    participant Dify as Dify (RAG / Workflow)

    User->>Worker: メッセージ送信
    Worker->>KV: ユーザー状態・関連メモリ取得
    Worker->>Dify: 質問文・文脈データを送信
    Dify-->>Worker: 回答生成結果
    Worker->>KV: 必要な記憶・状態更新
    Worker-->>User: Discord へ返信
```

## 設計メモ・今後追記したい項目

- KV のキー設計（ユーザー単位・スレッド単位の履歴やプロフィール情報の扱い）
- Dify ナレッジベース（RAG）の更新ルールと検索精度の調整ポイント
- 応答速度やトークン消費を抑えるための工夫
