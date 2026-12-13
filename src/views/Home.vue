<template>
  <div class="main-content">
    <HubSection />
    
    <section id="certificados" class="section" data-section="certificates">
      <div class="container">
        <CertificateSlider />
      </div>
    </section>
    
    <AboutSection 
      @download-diploma="handleDownloadDiploma"
    />
    
    <ContactSection 
      :contact="contact"
      @track-contact-click="handleContactClick"
    />
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import HubSection from '@/components/hub/HubSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import CertificateSlider from '@/components/CertificateSlider.vue'
import { usePortfolioData } from '@/composables/usePortfolioData'
import { usePortfolio } from '@/composables/usePortfolio'

const { t } = useI18n()
const { contact, assets } = usePortfolioData()
const { downloadFile } = usePortfolio()

const handleDownloadDiploma = () => {
  downloadFile(
    assets.diplomaPdf,
    'RepresentacaoVisualDiplomaDigital-FIAP.pdf',
    'diploma_download'
  )
}

const handleContactClick = (contactType) => {
  console.log('Contact clicked:', contactType)
  // Analytics tracking handled in usePortfolio
}
</script>
