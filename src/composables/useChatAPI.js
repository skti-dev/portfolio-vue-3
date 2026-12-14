import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { usePortfolioData } from "./usePortfolioData";
import { useCertificateData } from "./useCertificateData";
import { districts, valise } from "@/data/hubProjects.js";

const formatPhone = (digits) =>
  digits.replace(/^(\d{2})(\d{2})(\d{5})(\d{4})$/, "+$1 ($2) $3-$4");

export function useChatAPI(apiBaseUrl) {
  const { locale, t } = useI18n();
  const isLoading = ref(false);
  const error = ref(null);
  const { contact } = usePortfolioData();
  const { certificates } = useCertificateData();

  // Contact details aren't present as text on the page, so they're sent explicitly.
  // Placed first so the worker's context truncation never drops them.
  const getContactSection = () => {
    const c = contact.value;
    const isPt = locale.value !== "en";
    return {
      section: isPt ? "Contato" : "Contact",
      content: [
        `Email: [${c.email}](mailto:${c.email})`,
        `WhatsApp: [${formatPhone(c.whatsapp)}](https://wa.me/${c.whatsapp})`,
        `LinkedIn: ${c.linkedin}`,
        `GitHub: ${c.github}`,
        isPt
          ? "Ao informar contatos, use links em markdown."
          : "When sharing contact details, use markdown links.",
      ].join("\n"),
    };
  };

  // The site itself is a showcase: tell the assistant how it was built so it can
  // answer "how was this made?" and pitch similar work to companies.
  const getSiteSection = () => {
    const isPt = locale.value !== "en";
    const path = window.location.pathname.replace(/^\/portfolio-vue-3/, "") || "/";
    return isPt
      ? {
          section: "Sobre este site",
          content: [
            "A página inicial é uma ilha 3D em voxel art, interativa: cada construção é uma categoria de projetos (prédios = sistemas, robô = IA, controle de videogame = jogos, escola = educação, caneca = apoiar com um café, balão = Valise, o produto pago).",
            "Feito pelo Augusto com Vue 3, Vite e Three.js (WebGL): câmera isométrica, modelos voxel com InstancedMesh, animações por lugar, modo claro/escuro, tela de carregamento com um skatista em pixel art que faz manobras a cada clique, e este assistente de IA rodando num Cloudflare Worker. Hospedado no GitHub Pages, sem backend próprio.",
            "Se perguntarem como o site foi feito, explique isso. Se a pessoa ou empresa quiser um site interativo, 3D ou com IA assim, diga que o Augusto faz esse tipo de projeto sob medida para empresas e convide a entrar em contato pelos links de contato.",
            `Página atual: ${path === "/sobre" ? "Sobre (formação, experiência, certificados e contato)" : "Ilha de projetos"}.`,
          ].join("\n"),
        }
      : {
          section: "About this website",
          content: [
            "The home page is an interactive 3D voxel-art island: each building is a project category (towers = systems, robot = AI, game controller = games, school = education, mug = support with a coffee, balloon = Valise, the paid product).",
            "Built by Augusto with Vue 3, Vite and Three.js (WebGL): isometric camera, voxel models with InstancedMesh, per-place animations, light/dark mode, a loading screen with a pixel-art skater that lands tricks on click, and this AI assistant running on a Cloudflare Worker. Hosted on GitHub Pages with no custom backend.",
            "If asked how the site was made, explain this. If a person or company wants an interactive, 3D or AI-powered website like this, say Augusto builds these custom for companies and invite them to get in touch through the contact links.",
            `Current page: ${path === "/sobre" ? "About (education, experience, certificates and contact)" : "Project island"}.`,
          ].join("\n"),
        };
  };

  // Projects live in the 3D scene and About lives on another page, so neither can be
  // scraped from the DOM: send them from the data sources.
  const getProjectsSection = () => {
    const isPt = locale.value !== "en";
    const lang = isPt ? "pt" : "en";
    // Grouped by island place so "where do I start?" can point at a building
    const lines = Object.entries(districts).flatMap(([id, d]) => [
      `${t(`hub.places.${id}.label`)} (${t(`hub.places.${id}.hint`)}):`,
      ...d.projects.map((p) => `- ${p.title}: ${p.desc[lang]} (${t("hub.ease." + p.ease)}, ${t("hub.progress", { n: p.progress })}) ${p.links[0].url}`),
    ]);
    lines.push(`- Valise (${isPt ? "produto pago" : "paid product"}): ${t("hub.valise.text")} ${valise.url}`);
    return {
      section: isPt ? "Projetos open source" : "Open source projects",
      content: lines.join("\n"),
    };
  };

  const getAboutSection = () => ({
    section: t("nav.about"),
    content: [
      `${t("about.education")}: ${t("about.educationText")}`,
      `${t("about.mainProjects")}: ${t("about.mainProjectsText")}`,
      `${t("about.interests")}: ${t("about.interestsText")}`,
      `${t("about.plus")}: ${t("about.plusText")}`,
    ]
      .join("\n")
      .substring(0, 2500),
  });

  const getCertificatesSection = () => ({
    section: t("nav.certificates"),
    content: certificates.value
      .map((c) => `- ${c.title} (${c.institution}, ${c.hours}h, ${c.date})`)
      .join("\n"),
  });

  // Order matters: the worker truncates the context at ~8000 characters.
  const getPageContext = () => {
    const builders = [getContactSection, getSiteSection, getAboutSection, getProjectsSection, getCertificatesSection];
    const sections = builders
      .map((build) => {
        try {
          return build();
        } catch (err) {
          console.warn("Failed to build chat context section:", err);
          return null;
        }
      })
      .filter((item) => item?.content);
    return {
      language: locale.value,
      sections,
      url: window.location.href,
      timestamp: new Date().toISOString(),
    };
  };

  const sendMessage = async (message) => {
    if (!message?.trim()) {
      throw new Error("Message cannot be empty");
    }

    isLoading.value = true;
    error.value = null;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout

      const response = await fetch(`${apiBaseUrl}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          message: message.trim(),
          language: locale.value,
          context: getPageContext(),
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `HTTP ${response.status}: ${response.statusText}`
        );
      }

      const data = await response.json();

      if (!data.response) {
        throw new Error("Invalid response format from API");
      }

      return data.response;
    } catch (err) {
      const errorMessage =
        err.name === "AbortError"
          ? t("chatbot.timeout")
          : err.message || t("chatbot.error");

      error.value = errorMessage;
      throw new Error(errorMessage);
    } finally {
      isLoading.value = false;
    }
  };

  return {
    isLoading,
    error,
    sendMessage,
  };
}
