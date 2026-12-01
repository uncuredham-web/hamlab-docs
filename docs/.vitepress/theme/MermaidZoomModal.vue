<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const isOpen = ref(false)
const svgHtml = ref('')
const scale = ref(1)

function closeModal() {
  isOpen.value = false
  scale.value = 1
}

function zoomIn() {
  scale.value = Math.min(2.5, Number((scale.value + 0.25).toFixed(2)))
}

function zoomOut() {
  scale.value = Math.max(0.5, Number((scale.value - 0.25).toFixed(2)))
}

function resetZoom() {
  scale.value = 1
}

function handleDocumentClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (!target) return

  const mermaidContainer = target.closest('.mermaid') as HTMLElement | null
  if (!mermaidContainer) return

  const svgEl = mermaidContainer.querySelector('svg')
  if (!svgEl) return

  const cloned = svgEl.cloneNode(true) as SVGSVGElement
  cloned.removeAttribute('width')
  cloned.removeAttribute('height')
  cloned.style.width = '100%'
  cloned.style.height = 'auto'
  cloned.style.maxWidth = 'none'

  svgHtml.value = cloned.outerHTML
  scale.value = 1
  isOpen.value = true
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isOpen.value) {
    closeModal()
  }
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleDocumentClick)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="mermaid-zoom-backdrop" @click.self="closeModal">
      <div class="mermaid-zoom-dialog" role="dialog" aria-modal="true" aria-label="構成図の拡大表示">
        <div class="mermaid-zoom-toolbar">
          <span class="mermaid-zoom-hint">図をクリックで拡大／縮小・Esc で閉じる</span>
          <div class="mermaid-zoom-actions">
            <button type="button" class="mermaid-zoom-btn" @click="zoomOut">－</button>
            <span class="mermaid-zoom-pct">{{ Math.round(scale * 100) }}%</span>
            <button type="button" class="mermaid-zoom-btn" @click="zoomIn">＋</button>
            <button type="button" class="mermaid-zoom-btn" @click="resetZoom">リセット</button>
            <button type="button" class="mermaid-zoom-btn mermaid-zoom-close" @click="closeModal">閉じる</button>
          </div>
        </div>
        <div class="mermaid-zoom-viewport">
          <div
            class="mermaid-zoom-canvas"
            :style="{ transform: `scale(${scale})` }"
            @click="zoomIn"
            v-html="svgHtml"
          />
        </div>
      </div>
    </div>
  </Teleport>
</template>
