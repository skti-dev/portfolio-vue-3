<template>
  <div
    class="loader"
    :class="{ leaving }"
    role="status"
    :aria-label="$t('hub.loader.label')"
    @pointerdown="trick"
  >
    <div class="scene">
      <div v-if="trickName" :key="'t' + count" class="trick-name">{{ trickName }}!</div>
      <svg
        class="skater"
        viewBox="0 0 24 24"
        shape-rendering="crispEdges"
        aria-hidden="true"
      >
        <g :key="'j' + count" :class="['rider', count ? 'jump ' + trickClass : 'roll']">
          <g class="body">
            <rect x="9" y="1" width="6" height="1" fill="#C06C84" />
            <rect x="8" y="2" width="9" height="1" fill="#C06C84" />
            <rect x="9" y="3" width="6" height="4" fill="#F2C29B" />
            <rect x="13" y="4" width="1" height="1" fill="#2A2C31" />
            <rect x="8" y="7" width="8" height="5" fill="#355C7D" />
            <rect x="7" y="8" width="1" height="2" fill="#355C7D" />
            <rect x="6" y="10" width="1" height="1" fill="#F2C29B" />
            <rect x="16" y="8" width="1" height="2" fill="#355C7D" />
            <rect x="17" y="10" width="1" height="1" fill="#F2C29B" />
            <rect x="9" y="12" width="6" height="1" fill="#2A2C31" />
            <rect x="9" y="13" width="2" height="3" fill="#2A2C31" />
            <rect x="13" y="13" width="2" height="3" fill="#2A2C31" />
            <rect x="8" y="16" width="3" height="1" fill="#F7F9FC" />
            <rect x="13" y="16" width="3" height="1" fill="#F7F9FC" />
          </g>
          <g class="board">
            <rect x="4" y="17" width="16" height="1" fill="#8A5A35" />
            <rect x="3" y="16" width="1" height="1" fill="#8A5A35" />
            <rect x="20" y="16" width="1" height="1" fill="#8A5A35" />
            <rect x="6" y="18" width="2" height="1" fill="#F2C46D" />
            <rect x="16" y="18" width="2" height="1" fill="#F2C46D" />
          </g>
        </g>
      </svg>
      <div class="ground" aria-hidden="true"></div>
    </div>

    <p class="status">{{ statusText }}</p>
    <div v-if="!play" class="bar" aria-hidden="true"><div class="fill" :style="{ width: Math.round(progress * 100) + '%' }"></div></div>
    <p class="hint">
      {{ $t('hub.loader.hint') }}
      <span v-if="count" class="count">· {{ $t('hub.loader.tricks', { n: count }) }}</span>
    </p>
    <button v-if="play" type="button" class="close" @pointerdown.stop @click.stop="$emit('close')">
      {{ $t('hub.loader.back') }}
    </button>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  progress: { type: Number, default: 0 },
  failed: { type: Boolean, default: false },
  leaving: { type: Boolean, default: false },
  play: { type: Boolean, default: false },
})
defineEmits(['close'])

const { t } = useI18n()

const TRICKS = [
  { name: 'Ollie', cls: 'ollie' },
  { name: 'Kickflip', cls: 'flip' },
  { name: 'Heelflip', cls: 'flip' },
  { name: 'Pop Shove-it', cls: 'shove' },
  { name: '360 Flip', cls: 'tre' },
  { name: 'Varial Flip', cls: 'tre' },
  { name: 'Hardflip', cls: 'flip' },
  { name: 'Nollie', cls: 'ollie' },
]

const count = ref(0)
const trickName = ref('')
const trickClass = ref('ollie')

function trick() {
  const pick = TRICKS[Math.floor(Math.random() * TRICKS.length)]
  trickName.value = pick.name
  trickClass.value = pick.cls
  count.value++
}

const statusText = computed(() => {
  if (props.play) return t('hub.loader.playTitle')
  if (props.failed) return t('hub.loader.failed')
  if (props.progress < 0.5) return t('hub.loader.step1')
  if (props.progress < 0.9) return t('hub.loader.step2')
  return t('hub.loader.step3')
})
</script>

<style scoped>
.loader {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 24px;
  background: var(--world-sky);
  color: var(--world-ink);
  cursor: pointer;
  user-select: none;
  transition: opacity 0.5s ease;
}
.loader.leaving {
  opacity: 0;
  pointer-events: none;
}
.scene {
  position: relative;
  width: min(360px, 80%);
  height: 200px;
  overflow: hidden;
}
.skater {
  position: absolute;
  left: 50%;
  bottom: 18px;
  width: 132px;
  height: 132px;
  transform: translateX(-50%);
  overflow: visible;
}
.rider.roll {
  animation: roll 0.42s ease-in-out infinite alternate;
}
.rider.jump {
  animation: jump 0.7s cubic-bezier(0.3, 0.7, 0.4, 1);
}
.board {
  transform-box: fill-box;
  transform-origin: center;
}
.jump.flip .board {
  animation: flip 0.5s linear 0.08s;
}
.jump.shove .board {
  animation: shove 0.5s linear 0.08s;
}
.jump.tre .board {
  animation: tre 0.55s linear 0.06s;
}
.ground {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 10px;
  height: 4px;
  background: repeating-linear-gradient(90deg, currentColor 0 18px, transparent 18px 34px);
  opacity: 0.35;
  animation: ground 0.6s linear infinite;
}
.trick-name {
  position: absolute;
  left: 50%;
  top: 0;
  transform: translateX(-50%);
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  font-weight: 800;
  font-size: 22px;
  color: var(--secondary-color);
  white-space: nowrap;
  animation: pop 0.9s ease-out forwards;
}
.status {
  margin: 0;
  font-weight: 600;
  font-size: 16px;
}
.bar {
  width: min(280px, 70%);
  height: 8px;
  border-radius: 999px;
  background: color-mix(in srgb, currentColor 15%, transparent);
  overflow: hidden;
}
.fill {
  height: 100%;
  border-radius: 999px;
  background: var(--primary-gradient);
  transition: width 0.4s ease;
}
.hint {
  margin: 0;
  font-size: 13px;
  color: var(--world-ink);
  opacity: 0.75;
}
.close {
  margin-top: 6px;
  min-height: 44px;
  padding: 0 20px;
  border: 0;
  border-radius: 999px;
  background: var(--primary-color);
  color: var(--on-primary);
  font: 600 14px/1 Inter, system-ui, sans-serif;
  cursor: pointer;
}
.count {
  font-weight: 600;
}
@keyframes roll {
  from { transform: translateY(0); }
  to { transform: translateY(-0.6px); }
}
@keyframes jump {
  0% { transform: translateY(0); }
  45% { transform: translateY(-9px); }
  100% { transform: translateY(0); }
}
@keyframes flip {
  0% { transform: scaleY(1); }
  25% { transform: scaleY(-1); }
  50% { transform: scaleY(1); }
  75% { transform: scaleY(-1); }
  100% { transform: scaleY(1); }
}
@keyframes shove {
  0% { transform: scaleX(1); }
  50% { transform: scaleX(-1); }
  100% { transform: scaleX(1); }
}
@keyframes tre {
  0% { transform: scale(1, 1); }
  25% { transform: scale(-1, -1); }
  50% { transform: scale(1, 1); }
  75% { transform: scale(-1, -1); }
  100% { transform: scale(1, 1); }
}
@keyframes ground {
  from { background-position: 0 0; }
  to { background-position: -34px 0; }
}
@keyframes pop {
  0% { opacity: 0; transform: translate(-50%, 10px) scale(0.8); }
  20% { opacity: 1; transform: translate(-50%, 0) scale(1.05); }
  80% { opacity: 1; }
  100% { opacity: 0; transform: translate(-50%, -8px); }
}
@media (prefers-reduced-motion: reduce) {
  .rider.roll, .ground { animation: none; }
}
</style>
