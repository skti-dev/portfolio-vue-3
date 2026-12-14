<template>
  <div class="certificate-list">
    <header class="list-head">
      <h2 class="section-title">{{ $t('certificates.title') }}</h2>
      <p class="list-intro">{{ $t('certificates.intro') }}</p>
    </header>

    <ul class="cert-grid">
      <li v-for="cert in sorted" :key="cert.id" class="cert">
        <div class="cert-main">
          <h3 class="cert-title">{{ cert.title }}</h3>
          <p class="cert-meta">
            <span class="cert-institution" :class="institutionClass(cert.institution)">{{ cert.institution }}</span>
            <span class="dot" aria-hidden="true">·</span>
            <span>{{ typeLabel(cert.type) }}</span>
            <span class="dot" aria-hidden="true">·</span>
            <span :title="`${cert.hours} ${$t('certificates.hours')}`">{{ cert.hours }}h</span>
            <span class="dot" aria-hidden="true">·</span>
            <time :datetime="isoDate(cert.date)">{{ formatDate(cert.date) }}</time>
          </p>
        </div>
        <a
          :href="cert.url"
          target="_blank"
          rel="noopener noreferrer"
          class="cert-link"
          :aria-label="`${$t('certificates.verifyLabel')}: ${cert.title}`"
        >
          {{ $t('certificates.verify') }}
          <i class="fas fa-external-link-alt" aria-hidden="true"></i>
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCertificateData } from '@/composables/useCertificateData'

const { t, te, locale } = useI18n()
const { certificates } = useCertificateData()

// Dates in the data are "DD/MM/YYYY".
const isoDate = (date) => {
  const [day, month, year] = date.split('/')
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
}

// Newest first.
const sorted = computed(() =>
  [...certificates.value].sort((a, b) => isoDate(b.date).localeCompare(isoDate(a.date)))
)

const formatDate = (date) => {
  const [day, month, year] = date.split('/').map(Number)
  return new Intl.DateTimeFormat(locale.value === 'pt' ? 'pt-BR' : 'en-US', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

const typeLabel = (type) =>
  te(`certificates.types.${type}`) ? t(`certificates.types.${type}`) : type

const institutionClass = (institution) => {
  const name = institution.toLowerCase()
  if (name.includes('alura')) return 'alura'
  if (name.includes('udemy')) return 'udemy'
  return ''
}
</script>

<style scoped>
.certificate-list {
  max-width: 1100px;
  margin: 0 auto;
}

.list-head {
  text-align: center;
  margin-bottom: 2.5rem;
}

.list-head .section-title {
  margin-bottom: 1.75rem;
}

.list-intro {
  color: var(--text-muted);
  margin: 0;
}

.cert-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 0.85rem;
}

.cert {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.1rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-left: 3px solid var(--primary-color);
  border-radius: 10px;
  box-shadow: 0 2px 10px var(--shadow);
}

.cert-main {
  min-width: 0;
}

.cert-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--text-color);
}

.cert-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 0.35rem;
  margin: 0.3rem 0 0;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.cert-institution {
  font-weight: 600;
  color: var(--primary-color);
}

.cert-institution.alura {
  color: var(--secondary-color);
}

.cert-institution.udemy {
  color: var(--tertiary-color);
}

.dot {
  opacity: 0.6;
}

.cert-link {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.8rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  color: var(--primary-color);
  font-weight: 600;
  font-size: 0.85rem;
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.cert-link:hover {
  background: rgba(var(--purple-rgb), 0.1);
  border-color: var(--primary-color);
}

.cert-link:focus-visible {
  outline: 3px solid rgba(var(--purple-rgb), 0.35);
  outline-offset: 2px;
}

.cert-link i {
  font-size: 0.75rem;
}

@media (max-width: 480px) {
  .cert-grid {
    grid-template-columns: 1fr;
  }

  .cert {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.6rem;
    padding: 0.9rem 1rem;
  }
}
</style>
