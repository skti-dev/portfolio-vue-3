<template>
  <section id="sobre" class="section about-section" data-section="about">
    <div class="container">
      <h2 class="section-title">{{ $t('sections.about') }}</h2>
      <div class="about">
        <article class="about-item experience">
          <header class="experience-head">
            <div>
              <h3>{{ $t('about.mainProjects') }}</h3>
              <p class="experience-intro">{{ $t('about.experienceIntro') }}</p>
            </div>
            <a
              :href="resume.url"
              :download="resume.name"
              class="download-link"
              :aria-label="$t('about.downloadResumeLabel')"
              @click="trackDownload"
            >
              <i class="fas fa-download" aria-hidden="true"></i>
              {{ $t('about.downloadResume') }}
            </a>
          </header>

          <ol class="timeline">
            <li v-for="job in experience" :key="job.id" class="timeline-item" :class="{ current: job.current }">
              <span class="timeline-dot" aria-hidden="true"></span>
              <div class="job-head">
                <h4 class="job-company">
                  {{ job.company }}<span v-if="job.location" class="job-location">, {{ job.location }}</span>
                </h4>
                <span v-if="job.current" class="job-badge">{{ $t('about.current') }}</span>
              </div>
              <p class="job-role">{{ job.role }}</p>
              <p class="job-period">
                <i class="far fa-calendar" aria-hidden="true"></i>
                <span v-for="(period, i) in job.periods" :key="period">
                  {{ period }}<span v-if="i < job.periods.length - 1" class="period-sep" aria-hidden="true"> ·</span>
                </span>
              </p>
              <ul class="job-highlights">
                <li v-for="(item, i) in job.highlights" :key="i">{{ item }}</li>
              </ul>
              <ul class="job-stack" :aria-label="$t('about.stack')">
                <li v-for="tech in job.stack" :key="tech">{{ tech }}</li>
              </ul>
            </li>
          </ol>
        </article>

        <div class="about-grid">
          <article class="about-item">
            <h3>{{ $t('about.education') }}</h3>
            <p>{{ $t('about.educationText') }}</p>
          </article>

          <article class="about-item">
            <h3>{{ $t('about.interests') }}</h3>
            <p>{{ $t('about.interestsText') }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import resumePt from '@/assets/docs/curriculo-augusto-seabra.pdf'
import resumeEn from '@/assets/docs/resume-augusto-seabra.pdf'
import { useExperienceData } from '@/composables/useExperienceData'

const { locale } = useI18n()
const { experience } = useExperienceData()

// Résumé in the site's language: Portuguese when the site is in PT, English otherwise.
// A plain same-origin link: mobile Chrome rejects JS-built download links
// (download + target=_blank) with "file wasn't available on site".
const resume = computed(() =>
  locale.value === 'pt'
    ? { url: resumePt, name: 'Currículo - Augusto Seabra.pdf' }
    : { url: resumeEn, name: 'Resume - Augusto Seabra.pdf' }
)

const trackDownload = () => {
  window.gtag?.('event', 'download', { event_category: 'file_download', event_label: 'resume_' + locale.value, value: 1 })
}
</script>

<style scoped>
.about-section {
  background-color: var(--background-secondary);
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  color: var(--primary-color);
  margin-bottom: 3rem;
  font-weight: 700;
}

.about {
  max-width: 900px;
  margin: 0 auto;
}

.about-item {
  margin-bottom: 2rem;
  padding: 2rem;
  background: var(--surface);
  border-radius: 12px;
  box-shadow: 0 4px 20px var(--shadow);
}

.about-item h3 {
  color: var(--primary-color);
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 600;
}

.about-item p {
  line-height: 1.8;
  color: var(--text-color);
  font-size: 1.05rem;
  margin-bottom: 0;
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.about-grid .about-item {
  margin-bottom: 0;
}

/* ---------- Experience timeline ---------- */
.experience-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.experience-head h3 {
  margin-bottom: 0.25rem;
}

.about-item .experience-intro {
  color: var(--text-muted);
  font-size: 1rem;
  line-height: 1.6;
}

.timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 7px;
  top: 8px;
  bottom: 8px;
  width: 2px;
  background: var(--border);
}

.timeline-item {
  position: relative;
  padding-left: 2.25rem;
  padding-bottom: 2rem;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-dot {
  position: absolute;
  left: 0;
  top: 6px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--surface);
  border: 3px solid var(--primary-color);
}

.timeline-item.current .timeline-dot {
  background: var(--primary-color);
  box-shadow: 0 0 0 4px rgba(var(--purple-rgb), 0.2);
}

.job-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.75rem;
}

.job-company {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-color);
}

.job-location {
  font-weight: 500;
  color: var(--text-muted);
}

.job-badge {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  background: rgba(var(--purple-rgb), 0.15);
  color: var(--primary-color);
}

.about-item .job-role {
  margin-top: 0.15rem;
  font-weight: 600;
  color: var(--primary-color);
  font-size: 1rem;
  line-height: 1.5;
}

.about-item .job-period {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 0.4rem;
  margin-top: 0.15rem;
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.5;
}

.job-period i {
  font-size: 0.8rem;
}

.period-sep {
  white-space: pre;
}

.job-highlights {
  margin: 0.75rem 0 0;
  padding-left: 1.1rem;
  color: var(--text-color);
  line-height: 1.7;
  font-size: 0.98rem;
}

.job-highlights li + li {
  margin-top: 0.4rem;
}

.job-highlights li::marker {
  color: var(--secondary-color);
}

.job-stack {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0.85rem 0 0;
  padding: 0;
}

.job-stack li {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 6px;
  background: var(--background-secondary);
  border: 1px solid var(--border);
  color: var(--text-color);
}

/* ---------- Résumé download ---------- */
.download-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
  background: var(--primary-color);
  color: var(--on-primary);
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  font-size: 0.95rem;
  white-space: nowrap;
}

.download-link:hover {
  background: color-mix(in srgb, var(--primary-color) 85%, black);
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.download-link:focus {
  outline: 3px solid rgba(var(--purple-rgb), 0.3);
  outline-offset: 2px;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }

  .about-item {
    padding: 1.5rem;
  }

  .about-item h3 {
    font-size: 1.3rem;
  }

  .about-item p {
    font-size: 1rem;
  }

  .about-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .experience-head {
    flex-direction: column;
    gap: 1rem;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 1.8rem;
  }

  .about-item {
    padding: 1.25rem 1rem;
  }

  .timeline-item {
    padding-left: 1.75rem;
  }

  .job-company {
    font-size: 1.1rem;
  }

  .job-highlights {
    font-size: 0.95rem;
  }
}
</style>
