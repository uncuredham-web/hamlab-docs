# はむラボ 全体アーキテクチャ

`mermaid
flowchart LR
    Discord[Discord] <--> Workers[Cloudflare Workers]
    Workers <--> KV[(Cloudflare KV)]
    Workers <--> Dify[Dify AI]
    Workers <--> GTasks[Google Tasks]
`