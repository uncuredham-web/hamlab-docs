import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import MermaidZoomModal from './MermaidZoomModal.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(MermaidZoomModal)
    })
  }
}
