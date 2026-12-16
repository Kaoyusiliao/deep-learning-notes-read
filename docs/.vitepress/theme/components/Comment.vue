<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'

const container = ref<HTMLElement | null>(null)
const { isDark } = useData()
const route = useRoute()

const GISCUS_ATTRS: Record<string, string> = {
  'data-repo': 'Kaoyusiliao/deep-learning-notes-read',
  'data-repo-id': 'R_kgDOWUsbbQ',
  'data-category': 'Announcements',
  'data-category-id': 'DIC_kwDOWUsbbc4DNlOr',
  'data-mapping': 'pathname',
  'data-strict': '0',
  'data-reactions-enabled': '1',
  'data-emit-metadata': '0',
  'data-input-position': 'bottom',
  'data-theme': 'preferred_color_scheme',
  'data-lang': 'zh-CN'
}

let retryTimer: number | undefined

function getFrame() {
  return container.value?.querySelector<HTMLIFrameElement>('iframe.giscus-frame')
}

function applyTheme() {
  const frame = getFrame()
  if (!frame?.contentWindow) return false
  frame.contentWindow.postMessage(
    { giscus: { setConfig: { theme: isDark.value ? 'dark' : 'light' } } },
    'https://giscus.app'
  )
  return true
}

function syncTheme(times = 20) {
  window.clearTimeout(retryTimer)
  const attempt = () => {
    if (applyTheme() || times <= 0) return
    retryTimer = window.setTimeout(() => {
      times -= 1
      attempt()
    }, 300)
  }
  attempt()
}

function mountGiscus() {
  const el = container.value
  if (!el) return
  el.innerHTML = ''
  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.async = true
  script.crossOrigin = 'anonymous'
  for (const [name, value] of Object.entries(GISCUS_ATTRS)) {
    script.setAttribute(name, value)
  }
  el.appendChild(script)
  syncTheme()
}

onMounted(() => {
  mountGiscus()
})

onUnmounted(() => {
  window.clearTimeout(retryTimer)
  if (container.value) container.value.innerHTML = ''
})

watch(
  () => route.path,
  async () => {
    await nextTick()
    mountGiscus()
  }
)

watch(isDark, () => {
  syncTheme()
})
</script>

<template>
  <div class="comment-wrapper">
    <div ref="container" class="giscus-container" />
  </div>
</template>

<style scoped>
.comment-wrapper {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--vp-c-divider);
}

.giscus-container {
  min-height: 150px;
}
</style>
