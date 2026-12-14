import { computed } from "vue";
import { useI18n } from "vue-i18n";
import resumePt from "@/assets/docs/curriculo-augusto-seabra.pdf";
import resumeEn from "@/assets/docs/resume-augusto-seabra.pdf";

// Résumé in the site's language: Portuguese when the site is in PT, English otherwise.
export function useResume() {
  const { locale } = useI18n();

  const resume = computed(() =>
    locale.value === "pt"
      ? { url: resumePt, name: "Currículo - Augusto Seabra.pdf" }
      : { url: resumeEn, name: "Resume - Augusto Seabra.pdf" }
  );

  const trackResume = (where) => {
    window.gtag?.("event", "download", {
      event_category: "file_download",
      event_label: `resume_${locale.value}_${where}`,
      value: 1,
    });
  };

  return { resume, trackResume };
}
