<template>
  <section id="projetos" class="hub" data-section="hub">
    <div id="inicio" class="anchor" aria-hidden="true"></div>
    <div class="hub-inner">
      <div class="world" :class="{ night }">
        <div ref="stage" class="stage"></div>

        <div class="intro">
          <h1>{{ $t('hub.title') }}</h1>
          <p>{{ $t('hub.subtitle') }}</p>
        </div>

        <button
          v-for="id in places"
          v-show="ready"
          :key="id"
          :ref="(el) => (labelEls[id] = el)"
          class="label"
          :class="{ on: selected === id }"
          type="button"
          @click="select(id)"
          @mouseenter="islandRef?.setActive(id)"
          @mouseleave="islandRef?.setActive(selected)"
        >{{ $t('hub.places.' + id + '.label') }}</button>

        <div class="tools">
          <button type="button" :aria-label="$t('hub.zoomIn')" @click="islandRef?.zoom(1.2)">+</button>
          <button type="button" :aria-label="$t('hub.zoomOut')" @click="islandRef?.zoom(1 / 1.2)">−</button>
          <button type="button" class="wide" :disabled="!ready" @click="playLoader">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 15h18M5 15l1 2M19 15l-1 2" /><circle cx="7.5" cy="19" r="1.5" /><circle cx="16.5" cy="19" r="1.5" /></svg>
            {{ $t('hub.playLoader') }}
          </button>
        </div>

        <HubLoader
          v-if="showLoader"
          :progress="playing ? 1 : progress"
          :failed="failed"
          :play="playing"
          :leaving="leaving"
          @close="closeLoader"
        />
      </div>

      <aside class="panel" aria-live="polite">
        <template v-if="!selected">
          <span class="kicker">{{ $t('hub.panel.kicker') }}</span>
          <h2>{{ $t('hub.panel.title') }}</h2>
          <p class="muted">{{ $t('hub.panel.text') }}</p>
          <div class="place-list">
            <button v-for="id in places" :key="id" type="button" class="place" @click="select(id)" @mouseenter="islandRef?.setActive(id)" @mouseleave="islandRef?.setActive(selected)">
              <span class="place-name">{{ $t('hub.places.' + id + '.label') }}</span>
              <span class="place-hint">{{ $t('hub.places.' + id + '.hint') }}</span>
            </button>
          </div>
        </template>

        <template v-else-if="districts[selected]">
          <button type="button" class="back" @click="select(null)">← {{ $t('hub.panel.back') }}</button>
          <h2>{{ $t('hub.places.' + selected + '.title') }}</h2>
          <p class="muted">{{ $t('hub.places.' + selected + '.text') }}</p>
          <article v-for="p in districts[selected].projects" :key="p.id" class="card">
            <a class="card-title" :href="p.links[0].url" target="_blank" rel="noopener noreferrer">{{ p.title }} <span aria-hidden="true">↗</span></a>
            <p>{{ p.desc[lang] }}</p>
            <div class="pills">
              <span class="pill dark">{{ $t('hub.ease.' + p.ease) }}</span>
              <span class="pill">{{ $t('hub.status.' + p.status) }}</span>
            </div>
            <div class="links">
              <a v-for="l in p.links" :key="l.url" :href="l.url" target="_blank" rel="noopener noreferrer" class="link" :class="{ primary: l.kind === 'demo' }">{{ $t('hub.links.' + l.kind) }}</a>
            </div>
          </article>
        </template>

        <template v-else-if="selected === 'cafe'">
          <button type="button" class="back" @click="select(null)">← {{ $t('hub.panel.back') }}</button>
          <h2>{{ $t('hub.cafe.title') }}</h2>
          <p class="muted">{{ $t('hub.cafe.text') }}</p>
          <a class="cta red" :href="support.buyMeACoffee" target="_blank" rel="noopener noreferrer">Buy me a coffee</a>
          <a class="cta outline" :href="support.githubSponsors" target="_blank" rel="noopener noreferrer">GitHub Sponsors</a>
          <div v-if="support.pixKey" class="pix">
            <strong>Pix</strong>
            <code>{{ support.pixKey }}</code>
          </div>
        </template>

        <template v-else-if="selected === 'valise'">
          <button type="button" class="back" @click="select(null)">← {{ $t('hub.panel.back') }}</button>
          <span class="pill paid">{{ $t('hub.valise.badge') }}</span>
          <h2>Valise</h2>
          <p class="muted">{{ $t('hub.valise.text') }}</p>
          <a class="cta dark" :href="valise.url" target="_blank" rel="noopener noreferrer">{{ $t('hub.valise.cta') }}</a>
        </template>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import HubLoader from './HubLoader.vue'
import { useTheme } from '@/composables/useTheme'
import { districts, places, support, valise } from '@/data/hubProjects.js'

const { t, locale } = useI18n()
const lang = computed(() => (locale.value === 'en' ? 'en' : 'pt'))

const stage = ref(null)
const labelEls = {} // plain object: the island moves these elements every frame
const selected = ref(null)
const { theme } = useTheme()
const night = computed(() => theme.value === 'dark')
const playing = ref(false)
const leaving = ref(false)
const progress = ref(0.08)
const ready = ref(false)
const failed = ref(false)
const showLoader = ref(true)
let island = null
const islandRef = ref(null)

function select(id) {
  selected.value = id
  islandRef.value?.setActive(id)
}

watch(night, (v) => islandRef.value?.setNight(v))

// Replay the loading screen so visitors can play with the skater
function playLoader() {
  playing.value = true
  leaving.value = false
  showLoader.value = true
}

function closeLoader() {
  leaving.value = true
  setTimeout(() => {
    showLoader.value = false
    playing.value = false
  }, 500)
}

const bubbleTexts = () => ({ jog: 'ON', ia: t('hub.bubbles.ia'), edu: t('hub.bubbles.edu') })

onMounted(async () => {
  const started = performance.now()
  try {
    progress.value = 0.25
    const { createIsland } = await import('@/three/island.js')
    progress.value = 0.6
    await new Promise((r) => requestAnimationFrame(r))
    island = createIsland(stage.value, {
      labels: labelEls,
      bubbles: bubbleTexts(),
      onPick: (id) => select(id),
      onReady: () => {
        progress.value = 1
        const wait = Math.max(0, 1400 - (performance.now() - started))
        setTimeout(() => {
          ready.value = true
          leaving.value = true
          setTimeout(() => {
            if (!playing.value) showLoader.value = false
          }, 550)
        }, wait)
      },
    })
    islandRef.value = island
    island.setNight(night.value)
    progress.value = 0.85
  } catch (err) {
    console.error('Hub island failed to start:', err)
    failed.value = true
    progress.value = 1
  }
})

watch(locale, () => {
  const texts = bubbleTexts()
  stage.value?.querySelectorAll('.hub-bubble').forEach((el) => {
    if (texts[el.dataset.place]) el.textContent = texts[el.dataset.place]
  })
})

onBeforeUnmount(() => island?.dispose())

defineExpose({ select })
</script>

<style scoped>
.hub {
  position: relative;
  padding: 96px 16px 40px;
  background: var(--bg);
  font-family: Inter, 'Segoe UI', system-ui, sans-serif;
  color: var(--text-color);
}
.anchor {
  position: absolute;
  top: 0;
}
.hub-inner {
  max-width: 1360px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: stretch;
}
.world {
  position: relative;
  flex: 999 1 640px;
  min-width: 0;
  height: min(720px, calc(100vh - 140px));
  min-height: 480px;
  border-radius: 28px;
  overflow: hidden;
  background: var(--world-sky);
  transition: background 0.6s ease;
}
.stage {
  position: absolute;
  inset: 0;
}
.stage :deep(canvas) {
  cursor: grab;
}
.stage :deep(.hub-bubble) {
  padding: 6px 12px;
  border-radius: 8px;
  background: var(--text-color);
  color: var(--surface);
  font: 700 15px/1 ui-monospace, Menlo, monospace;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
.stage :deep(.hub-bubble[data-place='jog']) {
  background: #1e8f4e;
}
.stage :deep(.hub-bubble[data-place='edu']) {
  background: #f2c46d;
  color: var(--text-color);
}
.intro {
  position: absolute;
  left: 28px;
  top: 24px;
  max-width: 380px;
  pointer-events: none;
  color: var(--world-ink);
  transition: color 0.6s ease;
}
.intro h1 {
  margin: 0;
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  font-weight: 800;
  font-size: clamp(32px, 4vw, 46px);
  line-height: 1;
  letter-spacing: -0.03em;
}
.intro p {
  margin: 10px 0 0;
  font-size: 16px;
}
.label {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 2;
  min-height: 40px;
  padding: 0 14px;
  border: 2px solid var(--surface);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text-color);
  font: 600 13px/1 Inter, system-ui, sans-serif;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.18);
  will-change: transform;
}
.label.on,
.label:hover {
  border-color: var(--primary-color);
  background: var(--primary-color);
  color: var(--on-primary);
}
.tools {
  position: absolute;
  left: 20px;
  bottom: 20px;
  z-index: 3;
  display: flex;
  gap: 8px;
}
.tools button {
  min-width: 44px;
  height: 44px;
  border: 0;
  border-radius: 999px;
  background: var(--surface);
  color: var(--text-color);
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
}
.tools button.wide {
  gap: 8px;
  padding: 0 16px;
  font: 600 13px/1 Inter, system-ui, sans-serif;
}
.tools button:disabled {
  opacity: 0.5;
  cursor: default;
}
.panel {
  flex: 1 1 340px;
  min-width: 0;
  border-radius: 28px;
  background: var(--background-secondary);
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-height: min(720px, calc(100vh - 140px));
  overflow-y: auto;
}
.panel h2 {
  margin: 0;
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  font-weight: 800;
  font-size: 32px;
  line-height: 1.05;
  letter-spacing: -0.02em;
}
.kicker {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}
.muted {
  margin: 0;
  color: var(--text-muted);
}
.place-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.place {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  padding: 0 16px;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--surface);
  color: var(--text-color);
  text-align: left;
  cursor: pointer;
  font: inherit;
}
.place:hover {
  border-color: var(--primary-color);
}
.place-name {
  font-weight: 600;
}
.place-hint {
  font-size: 13px;
  color: var(--text-muted);
}
.back {
  align-self: flex-start;
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text-color);
  cursor: pointer;
  font: inherit;
}
.card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  border-radius: 16px;
  background: var(--surface);
}
.card p {
  margin: 0;
  font-size: 14px;
  color: var(--text-muted);
}
.card-title {
  font-weight: 700;
  font-size: 17px;
  color: var(--text-color);
  text-decoration: none;
}
.card-title:hover {
  text-decoration: underline;
}
.pills,
.links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.pill {
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  font-size: 12px;
  color: var(--text-muted);
}
.pill.dark {
  border-color: var(--primary-color);
  background: var(--primary-color);
  color: var(--on-primary);
  font-weight: 600;
}
.pill.paid {
  align-self: flex-start;
  border-color: transparent;
  background: var(--primary-gradient);
  color: #ffffff;
  font-weight: 700;
}
.link {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--primary-color);
  color: var(--primary-color);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
}
.link:hover,
.link.primary {
  background: var(--primary-color);
  color: var(--on-primary);
}
.cta {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  border-radius: 999px;
  font-weight: 600;
  text-decoration: none;
}
.cta.red {
  background: var(--secondary-color);
  color: var(--on-primary);
}
.cta.dark {
  background: var(--primary-color);
  color: var(--on-primary);
}
.cta.outline {
  border: 1px solid var(--primary-color);
  color: var(--primary-color);
}
.pix {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px;
  border-radius: 16px;
  background: var(--surface);
}
@media (max-width: 720px) {
  .hub {
    padding-top: 84px;
  }
  .world {
    height: 70vh;
    min-height: 420px;
  }
  .intro {
    left: 18px;
    top: 16px;
  }
  .tools button.wide {
  gap: 8px;
  padding: 0 16px;
  font: 600 13px/1 Inter, system-ui, sans-serif;
}
.tools button:disabled {
  opacity: 0.5;
  cursor: default;
}
.panel {
    max-height: none;
  }
  .label {
    min-height: 30px;
    padding: 0 10px;
    font-size: 11px;
  }
}
</style>
