# 歩数連動旅行「旅レポ」

日々の歩数データと連動し、ルート進行に合わせて AI 観光・グルメガイドを生成するバーチャル旅行ゲームです。

## 基本仕様

- **歩数連携:** Garmin vivosmart / iOS ヘルスケア / iPhone ショートカット Webhook
- **ルート例:** 東海道五十三次（東京・日本橋 → 京都・三条大橋）

## 進行イメージ（たたき台）

```mermaid
flowchart TB
    subgraph iPhone["iPhone"]
        Health["ヘルスケア"]
        Shortcut["ショートカット"]
        Health --> Shortcut
    end

    Worker["workers"]

    subgraph Dify["Dify"]
        Route["ルート進行"]
        Guide["AI観光ガイド"]
        Route --> Guide
    end

    Discord["Discord"]

    Shortcut -->|"歩数 Webhook"| Worker
    Worker -->|"進行・ガイド生成依頼"| Route
    Guide -->|"ガイド配信"| Discord
```

## 設計メモ・今後追記したい項目

- 歩数から移動距離・宿場到着への換算ルール
- 到着地点ごとに生成する観光スポット・ご当地グルメ案内の構成
- ほかのルート展開や記録振り返り機能のアイデア
