import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(
  defineConfig({
    lang: 'ja-JP',
    title: 'はむラボ',
    description: 'Cloudflare Workers・Dify・Discordで構築した個人エコシステムと、自作ゲームの設計ドキュメント',
    base: '/hamlab-docs/',
    head: [
      ['link', { rel: 'icon', type: 'image/png', href: '/hamlab-docs/hamlab-icon.png' }],
      ['meta', { name: 'robots', content: 'noindex, nofollow' }]
    ],
    themeConfig: {
      siteTitle: 'はむラボ',
      logo: '/hamlab-icon.png',
      nav: [
        { text: 'ホーム', link: '/' },
        { text: 'システム構成', link: '/architecture/overview' },
        { text: '自作ゲーム・作品', link: '/works/golem-project' }
      ],
      sidebar: [
        {
          text: 'システム構成・構築ガイド',
          items: [
            { text: '全体アーキテクチャ', link: '/architecture/overview' },
            { text: 'AI秘書「はまいさん」', link: '/architecture/hamai-bot' },
            { text: '通知・連携「はまらむさん」', link: '/architecture/hamalarm-cron' },
            { text: 'ゲームニュース自動配信', link: '/architecture/game-news' }
          ]
        },
        {
          text: 'オリジナル作品・ゲーム',
          items: [
            { text: 'ゴーレムバトル', link: '/works/golem-project' },
            { text: '歩数連動旅行「旅レポ」', link: '/works/tabirepo' }
          ]
        }
      ],
      search: {
        provider: 'local',
        options: {
          translations: {
            button: { buttonText: '検索', buttonAriaLabel: '検索' },
            modal: {
              noResultsText: '該当する結果が見つかりませんでした：',
              resetButtonTitle: '検索条件をクリア',
              footer: {
                selectText: '選択',
                navigateText: '移動',
                closeText: '閉じる'
              }
            }
          }
        }
      },
      outline: {
        level: [2, 3],
        label: '目次'
      },
      docFooter: {
        prev: '前のページ',
        next: '次のページ'
      }
    },
    mermaid: { theme: 'default' },
    vite: {
      optimizeDeps: {
        include: ['fastdom', 'fastdom/extensions/fastdom-promised.js']
      },
      ssr: {
        noExternal: ['vitepress-plugin-mermaid', 'mermaid']
      }
    }
  })
)