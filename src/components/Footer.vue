<template>
  <footer class="footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <div class="footer-id">
          <img
            :src="assets.profilePicture"
            :alt="$t('hero.profileAlt')"
            class="footer-photo"
            width="64"
            height="64"
            loading="lazy"
          />
          <div>
            <router-link to="/" class="footer-logo">{{ $t('portfolio') }}</router-link>
            <p class="footer-name">Augusto Seabra</p>
          </div>
        </div>
        <p class="footer-tagline">{{ $t('footer.tagline') }}</p>
        <div class="footer-social">
          <a :href="contact.github" target="_blank" rel="noopener" aria-label="GitHub"><i class="fab fa-github" aria-hidden="true"></i></a>
          <a :href="contact.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin-in" aria-hidden="true"></i></a>
          <a :href="`mailto:${contact.email}`" aria-label="Email"><i class="fas fa-envelope" aria-hidden="true"></i></a>
        </div>
      </div>

      <nav class="footer-col" :aria-label="$t('footer.navigate')">
        <h3>{{ $t('footer.navigate') }}</h3>
        <ul>
          <li><router-link to="/">{{ $t('nav.projects') }}</router-link></li>
          <li><router-link to="/sobre">{{ $t('nav.about') }}</router-link></li>
          <li><router-link :to="{ path: '/sobre', hash: '#certificados' }">{{ $t('nav.certificates') }}</router-link></li>
          <li><router-link :to="{ path: '/sobre', hash: '#contato' }">{{ $t('nav.contact') }}</router-link></li>
        </ul>
      </nav>

      <div class="footer-col">
        <h3>{{ $t('footer.connect') }}</h3>
        <ul>
          <li><a :href="contact.github" target="_blank" rel="noopener">GitHub</a></li>
          <li><a :href="contact.linkedin" target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a :href="`https://wa.me/${contact.whatsapp}`" target="_blank" rel="noopener">WhatsApp</a></li>
          <li><a :href="`mailto:${contact.email}`">Email</a></li>
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <p>© {{ year }} {{ $t('footer.copyright') }}</p>
      <button type="button" class="footer-top" @click="scrollTop">
        {{ $t('footer.backToTop') }} <span aria-hidden="true">↑</span>
      </button>
    </div>
  </footer>
</template>

<script setup>
import { usePortfolioData } from '@/composables/usePortfolioData'

const { contact, assets } = usePortfolioData()
const year = new Date().getFullYear()
const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<style scoped>
.footer {
  background: var(--background-secondary);
  color: var(--text-muted);
  padding: 3.5rem 0 0;
  font-size: 0.92rem;
  text-align: left;
  border-top: 1px solid var(--border);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  padding-bottom: 2.5rem;
}

.footer-id {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.footer-photo {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  border: 2px solid var(--surface);
  box-shadow: 0 0 0 2px var(--secondary-color), 0 4px 12px var(--shadow);
}

.footer-name {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.3;
}

.footer-logo {
  display: inline-block;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--text-color);
  text-decoration: none;
  letter-spacing: 0.02em;
}

.footer-tagline {
  margin-top: 0.6rem;
  max-width: 34ch;
  line-height: 1.6;
}

.footer-social {
  display: flex;
  gap: 0.6rem;
  margin-top: 1.25rem;
}

.footer-social a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--border);
  color: var(--text-color);
  text-decoration: none;
  transition: border-color 0.2s, color 0.2s, background 0.2s;
}

.footer-social a:hover {
  color: var(--secondary-color);
  border-color: var(--secondary-color);
  background: var(--surface);
}

.footer-col h3 {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-color);
  margin-bottom: 1rem;
}

.footer-col ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.footer-col a {
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s;
}

.footer-col a:hover {
  color: var(--secondary-color);
}

.footer-bottom {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: flex-start;
  justify-content: space-between;
  padding-top: 1.25rem;
  padding-bottom: 1.5rem;
  border-top: 1px solid var(--border);
  font-size: 0.82rem;
  color: var(--text-muted);
}

.footer-top {
  background: none;
  border: none;
  color: var(--text-muted);
  font: inherit;
  cursor: pointer;
  padding: 0;
  transition: color 0.2s;
}

.footer-top:hover {
  color: var(--secondary-color);
}

a:focus-visible,
.footer-top:focus-visible {
  outline: 2px solid var(--secondary-color);
  outline-offset: 3px;
  border-radius: 4px;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 2fr 1fr 1fr;
    gap: 3rem;
  }

  .footer-bottom {
    flex-direction: row;
    align-items: center;
    /* room for the floating chatbot button */
    padding-right: calc(32px + 80px);
  }
}

/* keep the bottom row clear of the floating chatbot button on small screens */
@media (max-width: 767px) {
  .footer-bottom {
    padding-bottom: 5.5rem;
  }
}
</style>
