<template>
  <section id="projetos" class="hub" data-section="hub">
    <div id="inicio" class="anchor" aria-hidden="true"></div>
    <div class="hub-inner">
      <div ref="worldEl" class="world" :class="{ night }">
        <div class="intro">
          <h1>{{ $t('hub.name') }}</h1>
          <p class="role">{{ $t('hub.role') }}</p>
          <p class="lead">{{ $t('hub.lead') }}</p>
          <div class="ctas">
            <a class="cta-btn primary" href="#destaques" @click.prevent="scrollToFeatured">{{ $t('hub.ctaFeatured') }} <span aria-hidden="true">↓</span></a>
            <a class="cta-btn" :href="resume.url" :download="resume.name" @click="trackResume('hub')">
              <i class="fas fa-download" aria-hidden="true"></i>{{ $t('hub.resume') }}
            </a>
            <a class="cta-btn icon" :href="contact.linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="fab fa-linkedin-in" aria-hidden="true"></i></a>
            <a class="cta-btn icon" :href="contact.github" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i class="fab fa-github" aria-hidden="true"></i></a>
          </div>
        </div>

        <div class="stage-area">
          <div ref="stage" class="stage"></div>

          <button
            v-for="id in places"
            v-show="ready"
            :key="id"
            :ref="(el) => (labelEls[id] = el)"
            class="label"
            :class="{ on: selected === id, premium: id === 'valise' }"
            type="button"
            @click="select(id)"
            @mouseenter="islandRef?.setActive(id)"
            @mouseleave="islandRef?.setActive(selected)"
          ><CrownIcon v-if="id === 'valise'" />{{ $t('hub.places.' + id + '.label') }}</button>

          <p v-show="ready && !explored" class="hint">
            <span aria-hidden="true">👆</span> {{ touch ? $t('hub.hintTouch') : $t('hub.hint') }}
          </p>
        </div>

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

      <aside ref="panelEl" class="panel" aria-live="polite">
        <template v-if="!selected">
          <span class="kicker">{{ $t('hub.panel.kicker') }}</span>
          <h2>{{ $t('hub.panel.title') }}</h2>
          <p class="muted">{{ $t('hub.panel.text') }}</p>
          <div class="place-list">
            <button v-for="id in places" :key="id" type="button" class="place" :class="{ premium: id === 'valise' }" @click="select(id)" @mouseenter="islandRef?.setActive(id)" @mouseleave="islandRef?.setActive(selected)">
              <span class="place-name"><CrownIcon v-if="id === 'valise'" />{{ $t('hub.places.' + id + '.label') }}</span>
              <span class="place-hint">{{ $t('hub.places.' + id + '.hint') }}</span>
            </button>
          </div>
        </template>

        <template v-else-if="districts[selected]">
          <button type="button" class="back" @click="select(null)">← {{ $t('hub.panel.back') }}</button>
          <h2>{{ $t('hub.places.' + selected + '.title') }}</h2>
          <p class="muted">{{ $t('hub.places.' + selected + '.text') }}</p>
          <article v-for="p in districts[selected].projects" :key="p.id" class="card" :class="{ highlight: p.highlight }">
            <a v-if="p.image" class="card-shot" :href="p.links[0].url" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
              <img :src="p.image" alt="" loading="lazy" width="720" height="383" />
            </a>
            <span v-if="p.highlight" class="pill highlight"><StarIcon />{{ $t('hub.highlight') }}</span>
            <a class="card-title" :href="p.links[0].url" target="_blank" rel="noopener noreferrer">{{ p.title }} <span aria-hidden="true">↗</span></a>
            <p>{{ p.desc[lang] }}</p>
            <div class="meta">
              <span class="pill dark">{{ $t('hub.ease.' + p.ease) }}</span>
              <div
                class="progress"
                :class="{ done: p.progress >= 100 }"
                role="progressbar"
                aria-valuemin="0"
                aria-valuemax="100"
                :aria-valuenow="p.progress"
                :aria-label="$t('hub.progressLabel')"
              >
                <span class="progress-track"><span class="progress-fill" :style="{ width: p.progress + '%' }"></span></span>
                <span class="progress-text">{{ $t('hub.progress', { n: p.progress }) }}</span>
              </div>
            </div>
            <div class="links">
              <a v-for="l in p.links" :key="l.url" :href="l.url" target="_blank" rel="noopener noreferrer" class="link" :class="{ primary: l.kind === 'demo' }">
                <PlayIcon v-if="l.kind === 'demo'" />
                <GithubIcon v-else />
                {{ linkLabel(l) }}
              </a>
            </div>
          </article>
        </template>

        <template v-else-if="selected === 'cafe'">
          <button type="button" class="back" @click="select(null)">← {{ $t('hub.panel.back') }}</button>
          <h2>{{ $t('hub.cafe.title') }}</h2>
          <p class="muted">{{ $t('hub.cafe.text') }}</p>
          <a class="cta red" :href="support.buyMeACoffee" target="_blank" rel="noopener noreferrer">Buy me a coffee</a>
          <div v-if="support.pixKey" class="pix">
            <strong>Pix</strong>
            <code>{{ support.pixKey }}</code>
            <button type="button" class="cta outline copy" @click="copyPix">
              {{ pixCopied ? $t('hub.cafe.copied') : $t('hub.cafe.copy') }}
            </button>
          </div>
        </template>

        <template v-else-if="selected === 'valise'">
          <button type="button" class="back" @click="select(null)">← {{ $t('hub.panel.back') }}</button>
          <span class="pill premium"><CrownIcon />{{ $t('hub.valise.badge') }}</span>
          <h2>Valise</h2>
          <p class="muted">{{ $t('hub.valise.text') }}</p>
          <a class="cta premium" :href="valise.url" target="_blank" rel="noopener noreferrer">{{ $t('hub.valise.cta') }}</a>
        </template>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { computed, h, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import HubLoader from './HubLoader.vue'
import { useTheme } from '@/composables/useTheme'
import { districts, places, support, valise } from '@/data/hubProjects.js'
import { usePortfolioData } from '@/composables/usePortfolioData'
import { useResume } from '@/composables/useResume'

const { t, locale } = useI18n()
const lang = computed(() => (locale.value === 'en' ? 'en' : 'pt'))

// Two kinds of link: the live demo, or the code (named by part when there are several repos)
const linkLabel = (l) =>
  l.kind === 'demo' ? t('hub.links.demo') : l.part ? t('hub.links.codePart', { part: t('hub.parts.' + l.part) }) : t('hub.links.code')

const icon = (viewBox, d, attrs = { fill: 'currentColor' }) => () =>
  h('svg', { width: 14, height: 14, viewBox, 'aria-hidden': 'true', class: 'icon', ...attrs }, [h('path', { d })])
const CrownIcon = icon('0 0 24 24', 'M2.5 7.5 7 11l5-7 5 7 4.5-3.5L19.5 19h-15z')
const StarIcon = icon('0 0 24 24', 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z')
const PlayIcon = icon('0 0 24 24', 'M7 4.5v15l12.5-7.5z')
const GithubIcon = icon(
  '0 0 16 16',
  'M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0z'
)

const pixCopied = ref(false)
let pixTimer
async function copyPix() {
  try {
    await navigator.clipboard.writeText(support.pixKey)
    pixCopied.value = true
    clearTimeout(pixTimer)
    pixTimer = setTimeout(() => (pixCopied.value = false), 2000)
  } catch {
    pixCopied.value = false
  }
}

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

const { contact } = usePortfolioData()
const { resume, trackResume } = useResume()
// Touch screens get "tap" instead of "click · drag" in the hint
const touch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches
// The hint goes away once the visitor has picked a place
const explored = ref(false)

function scrollToFeatured() {
  document.getElementById('destaques')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const panelEl = ref(null)
const worldEl = ref(null)

function select(id) {
  if (id) explored.value = true
  selected.value = id
  islandRef.value?.setActive(id)
  // On narrow screens the panel sits below the island: bring it into view,
  // otherwise tapping a place looks like it does nothing
  const panel = panelEl.value
  const world = worldEl.value
  if (id && panel && world && panel.offsetTop > world.offsetTop + 10) {
    requestAnimationFrame(() => panel.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }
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

onBeforeUnmount(() => {
  island?.dispose()
  clearTimeout(pixTimer)
})

defineExpose({ select })
</script>

<style scoped>
.hub {
  position: relative;
  /* .main-content already clears the fixed header */
  padding: 20px 16px 40px;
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
.stage-area,
.stage {
  position: absolute;
  inset: 0;
}
/* Wide screens: the intro sits over the left of the island, so the island
   moves right and shows a bit smaller (read by island.js on resize) */
.stage {
  --island-shift: 0.2;
  --island-scale: 1.2;
}
.stage-area {
  z-index: 1; /* labels stay under the intro text */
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
  z-index: 3;
  max-width: 400px;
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
.intro .role {
  margin: 8px 0 0;
  font-size: 17px;
  font-weight: 700;
}
.intro .lead {
  margin: 8px 0 0;
  font-size: 15px;
  line-height: 1.45;
}
.ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
  pointer-events: auto;
}
.cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  border-radius: 999px;
  background: var(--surface);
  color: var(--text-color);
  font: 600 14px/1 Inter, system-ui, sans-serif;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  transition: transform 0.15s ease, background 0.15s ease;
}
.cta-btn:hover {
  transform: translateY(-1px);
}
.cta-btn.primary {
  background: var(--primary-color);
  color: var(--on-primary);
}
.cta-btn.icon {
  width: 40px;
  padding: 0;
  justify-content: center;
  font-size: 16px;
}
.hint {
  position: absolute;
  right: 20px;
  bottom: 20px;
  z-index: 3;
  margin: 0;
  padding: 10px 16px;
  border-radius: 999px;
  background: var(--text-color);
  color: var(--surface);
  font: 600 13px/1.2 Inter, system-ui, sans-serif;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  pointer-events: none;
  animation: hint-bob 2.4s ease-in-out infinite;
}
@keyframes hint-bob {
  50% {
    transform: translateY(-4px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .hint {
    animation: none;
  }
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
.card.highlight {
  border: 2px solid #2e9e5b;
  box-shadow: 0 6px 20px rgba(46, 158, 91, 0.18);
}
.card-shot {
  display: block;
  margin: -4px -4px 2px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--border);
}
.card-shot img {
  display: block;
  width: 100%;
  height: auto;
  transition: transform 0.3s ease;
}
.card-shot:hover img {
  transform: scale(1.03);
}
.pill.highlight {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-color: transparent;
  background: #2e9e5b;
  color: #fff;
  font-weight: 700;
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
.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}
.progress {
  flex: 1 1 140px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.progress-track {
  flex: 1;
  height: 8px;
  border-radius: 999px;
  background: var(--border);
  overflow: hidden;
}
.progress-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--primary-gradient);
}
.progress.done .progress-fill {
  background: #2e9e5b;
}
.progress-text {
  flex: none;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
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
.pill.premium {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-color: transparent;
  background: var(--premium);
  color: var(--on-premium);
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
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
.cta.premium {
  background: var(--premium);
  color: var(--on-premium);
}
.cta.premium:hover {
  background: var(--premium-strong);
}
/* Valise: premium gold with a crown */
.label.premium,
.place.premium {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.label.premium {
  border-color: var(--premium);
  background: var(--premium);
  color: var(--on-premium);
}
.label.premium.on,
.label.premium:hover {
  border-color: var(--premium-strong);
  background: var(--premium-strong);
  color: var(--on-premium);
}
.place.premium {
  display: flex;
  border-color: var(--premium);
  background: var(--premium-soft);
}
.place.premium:hover {
  border-color: var(--premium-strong);
}
.place.premium .place-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.place.premium .place-name .icon {
  color: var(--premium-icon);
}
.icon {
  flex: none;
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
.pix code {
  word-break: break-all;
}
.pix .copy {
  margin-top: 8px;
  background: transparent;
  cursor: pointer;
  font: inherit;
}
@media (max-width: 720px) {
  .hub {
    padding-top: 16px;
  }
  /* Phone: the intro sits above the island instead of over it, and the
     island gets a compact fixed area so the page doesn't need much scrolling */
  .world {
    display: flex;
    flex-direction: column;
    height: auto;
    min-height: 0;
  }
  .intro {
    position: static;
    max-width: none;
    padding: 20px 18px 0;
  }
  .intro .role {
    font-size: 15px;
  }
  .intro .lead {
    font-size: 14px;
  }
  .stage {
    --island-shift: 0;
    --island-scale: 1;
  }
  .stage-area {
    position: relative;
    inset: auto;
    height: 50vh;
    min-height: 320px;
    max-height: 440px;
  }
  .hint {
    left: 50%;
    right: auto;
    bottom: 76px;
    translate: -50% 0;
    white-space: nowrap;
    font-size: 12px;
  }
  .panel {
    max-height: none;
    scroll-margin-top: 76px;
  }
  .label {
    min-height: 30px;
    padding: 0 10px;
    font-size: 11px;
  }
}
</style>
