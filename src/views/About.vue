<template>
  <div class="main-content">
    <AboutSection @download-diploma="handleDownloadDiploma" />

    <section id="certificados" class="section" data-section="certificates">
      <div class="container">
        <CertificateSlider />
      </div>
    </section>

    <ContactSection :contact="contact" />
  </div>
</template>

<script setup>
import AboutSection from '@/components/sections/AboutSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import CertificateSlider from '@/components/CertificateSlider.vue'
import { usePortfolioData } from '@/composables/usePortfolioData'
import { usePortfolio } from '@/composables/usePortfolio'

const { contact, assets } = usePortfolioData()
const { downloadFile } = usePortfolio()

const handleDownloadDiploma = () => {
  downloadFile(assets.diplomaPdf, 'RepresentacaoVisualDiplomaDigital-FIAP.pdf', 'diploma_download')
}
</script>
