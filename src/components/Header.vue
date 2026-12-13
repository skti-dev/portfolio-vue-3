<template>
  <header class="header">
    <!-- Mobile menu overlay -->
    <div class="mobile-overlay" :class="{ active: isMobileMenuOpen }" @click="closeMobileMenu"></div>
    
    <nav class="nav container">
      <router-link to="/" class="logo" :title="$t('backToTop')" @click="closeMobileMenu">{{ $t('portfolio') }}</router-link>

      <!-- Mobile menu button -->
      <button class="mobile-menu-btn" @click="toggleMobileMenu" :class="{ active: isMobileMenuOpen }">
        <span></span>
        <span></span>
        <span></span>
      </button>
      
      <!-- Navigation links -->
      <ul class="nav-links" :class="{ active: isMobileMenuOpen }">
        <li><router-link to="/" @click="closeMobileMenu">{{ $t('nav.projects') }}</router-link></li>
        <li><router-link to="/sobre" @click="closeMobileMenu">{{ $t('nav.about') }}</router-link></li>
        <li><router-link :to="{ path: '/sobre', hash: '#certificados' }" @click="closeMobileMenu">{{ $t('nav.certificates') }}</router-link></li>
        <li><router-link :to="{ path: '/sobre', hash: '#contato' }" @click="closeMobileMenu">{{ $t('nav.contact') }}</router-link></li>
      </ul>

      <!-- Language toggle (always visible, outside the mobile menu) -->
      <div class="language-toggle header-language">
        <button
          class="language-btn theme-btn"
          type="button"
          :aria-label="theme === 'dark' ? $t('nav.toLight') : $t('nav.toDark')"
          :title="theme === 'dark' ? $t('nav.toLight') : $t('nav.toDark')"
          @click="toggleTheme"
        >
          <svg v-if="theme === 'dark'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
        </button>
        <button 
          class="language-btn" 
          :class="{ active: $i18n.locale === 'pt' }"
          @click="changeLanguage('pt')"
        >
          PT
        </button>
        <button 
          class="language-btn" 
          :class="{ active: $i18n.locale === 'en' }"
          @click="changeLanguage('en')"
        >
          EN
        </button>
      </div>
    </nav>
  </header>
</template>

<script>
import { useTheme } from '@/composables/useTheme'

export default {
  setup() {
    return useTheme()
  },
  data() {
    return {
      isMobileMenuOpen: false
    }
  },
  methods: {
    changeLanguage(locale) {
      this.$i18n.locale = locale
      localStorage.setItem('preferredLanguage', locale)
      // Close mobile menu after language change
      this.closeMobileMenu()
    },
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen
      this.updateBodyScroll()
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false
      this.updateBodyScroll()
    },
    updateBodyScroll() {
      // Prevent body scroll when mobile menu is open
      if (this.isMobileMenuOpen) {
        document.body.classList.add('mobile-menu-open')
      } else {
        document.body.classList.remove('mobile-menu-open')
      }
    }
  },
  mounted() {
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.$el.contains(e.target)) {
        this.closeMobileMenu()
      }
    })
    
    // Close mobile menu on window resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) {
        this.closeMobileMenu()
      }
    })
  },
  beforeUnmount() {
    // Clean up body class when component is destroyed
    document.body.classList.remove('mobile-menu-open')
  }
}
</script>

<style scoped>
.theme-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 30px;
}
</style>
