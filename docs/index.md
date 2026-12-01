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
    details: Cloudflare Workers × Dify × KV による RAG 長期記憶を備えた Discord AI 秘書基盤。
    link: /architecture/hamai-bot
  - title: 通知・タスク連携「はまらむさん」
    details: Ham + Alarm。Google Tasks や天気予報と連動し、Discord のボタン操作で完結する定期通知システム。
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

* **2026-12**: Dify Cloud の制限対応として、ストレッチ達成ご褒美の生成を Cloudflare Workers へ移管（直近2時間の未通知ニュース＋旅レポ文面フォールバックに変更）