<template>
  <section id="destaques" class="featured" data-section="featured" aria-labelledby="featured-title">
    <div class="featured-inner">
      <span class="kicker">{{ $t('featured.kicker') }}</span>
      <h2 id="featured-title">{{ $t('featured.title') }}</h2>
      <p class="muted intro-text">{{ $t('featured.text') }}</p>

      <div class="grid">
        <article v-for="p in featured" :key="p.id" class="item">
          <header>
            <span class="metric">{{ p.metric[lang] }}</span>
            <h3>
              <a v-if="p.link" :href="p.link" target="_blank" rel="noopener noreferrer">{{ p.title }} <span aria-hidden="true">↗</span></a>
              <template v-else>{{ p.title }}</template>
            </h3>
            <p class="role">{{ p.role[lang] }}</p>
          </header>

          <p class="problem">{{ p.problem[lang] }}</p>

          <h4>{{ $t('featured.decisions') }}</h4>
          <ul>
            <li v-for="d in p.decisions[lang]" :key="d">{{ d }}</li>
          </ul>

          <div class="tech" :aria-label="$t('featured.tech')">
            <span v-for="tech in p.tech" :key="tech">{{ tech }}</span>
          </div>

          <p v-if="!p.link" class="private">{{ $t('featured.private') }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { featured } from '@/data/featured.js'

const { locale } = useI18n()
const lang = computed(() => (locale.value === 'en' ? 'en' : 'pt'))
</script>

<style scoped>
.featured {
  padding: 24px 16px 64px;
  background: var(--bg);
  color: var(--text-color);
  font-family: Inter, 'Segoe UI', system-ui, sans-serif;
  scroll-margin-top: 72px;
}
.featured-inner {
  max-width: 1360px;
  margin: 0 auto;
}
.kicker {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}
h2 {
  margin: 6px 0 0;
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  font-weight: 800;
  font-size: clamp(28px, 3.4vw, 38px);
  line-height: 1.05;
  letter-spacing: -0.02em;
}
.muted {
  color: var(--text-muted);
}
.intro-text {
  margin: 10px 0 0;
  max-width: 640px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 28px;
}
.item {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  border-radius: 24px;
  background: var(--background-secondary);
}
.metric {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--primary-color);
  color: var(--on-primary);
  font-size: 12px;
  font-weight: 700;
}
h3 {
  margin: 12px 0 0;
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  font-weight: 800;
  font-size: 24px;
  letter-spacing: -0.01em;
}
h3 a {
  color: inherit;
  text-decoration: none;
}
h3 a:hover {
  text-decoration: underline;
}
.role {
  margin: 4px 0 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-muted);
}
.problem {
  margin: 0;
  line-height: 1.55;
}
h4 {
  margin: 4px 0 0;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-muted);
}
ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  line-height: 1.45;
}
.tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  padding-top: 4px;
}
.tech span {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 12px;
  font-weight: 600;
}
.private {
  margin: 0;
  font-size: 12px;
  color: var(--text-muted);
}
@media (max-width: 720px) {
  .grid {
    grid-template-columns: 1fr;
  }
  .item {
    padding: 20px;
  }
}
</style>
