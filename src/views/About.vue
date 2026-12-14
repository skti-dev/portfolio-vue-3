<template>
  <div class="main-content">
    <AboutSection />

    <section id="certificados" class="section" data-section="certificates">
      <div class="container">
        <CertificateList />
      </div>
    </section>

    <ContactSection :contact="contact" />
  </div>
</template>

<script setup>
import AboutSection from '@/components/sections/AboutSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import CertificateList from '@/components/CertificateList.vue'
import { usePortfolioData } from '@/composables/usePortfolioData'

const { contact } = usePortfolioData()
</script>
