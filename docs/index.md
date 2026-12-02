---
layout: home

hero:
  name: "はむラボ"
  text: "システム構成 & 自作ゲーム・作品"
  tagline: "Cloudflare Workers・Dify・Discordで構築した個人エコシステムと、自作ゲームの設計ドキュメント"
  actions:
    - theme: brand
      text: 全体アーキテクチャ
      link: /architecture/overview
    - theme: alt
      text: 自作ゲーム・作品
      link: /works/golem-project

features:
  - title: AI秘書「はまいさん」
    details: Cloudflare Workers × Dify × KV による対話・長期記憶と、Google Tasks / Calendar 直接登録メニューを備えた Discord AI 秘書基盤。
    link: /architecture/hamai-bot
  - title: 通知・タスク連携「はまらむさん」
    details: Ham + Alarm。朝ブリーフィング・夜天気・ストレッチ通知や Google Tasks 連携を Cloudflare Workers と Discord Webhook / ボタンで完結するシステム。
    link: /architecture/hamalarm-cron
  - title: ゲームニュース自動配信
    details: Dify による記事スコアリングと、Discord ボタンのフィードバック学習を組み合わせた毎朝のニュース収集基盤。
    link: /architecture/game-news
  - title: ゴーレムバトル
    details: 予算 1,000G とレアリティ制限の中でパーツを組み合わせて戦うブラウザ対戦ゲーム。
    link: /works/golem-project
  - title: 歩数連動旅行「旅レポ」
    details: iPhone の歩数データ Webhook と連動し、東海道五十三次などの旅路と AI 観光ガイドを生成。
    link: /works/tabirepo
---

## 更新履歴

* **2026-12**: 「はまいさん」に `/menu`（予定登録・タスク登録・直近1週間予定＆全件Todo確認の3ボタン＋モーダル）を追加し、Google Tasks / Calendar へ Dify 経由なしで直接登録・確認できるよう拡張
* **2026-12**: 「はまらむさん」の朝ブリーフィング・夜天気通知を Cloudflare Workers ＋ Discord Webhook の純粋な実装に統一し、Todo は直近1か月制限を外して未完了全件取得に変更
* **2026-12**: はまらむさんのストレッチ通知に対して、達成時のご褒美を変更