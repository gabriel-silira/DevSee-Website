import type { Dictionary } from "./en.ts";
const description =
  "Uma rede social para desenvolvedores e makers descobrirem projetos, compartilharem código e acompanharem jornadas reais de desenvolvimento.";
export const ptBR = {
  common: {
    site: "Site do DevSee",
    optional: "Opcional",
    required: "Obrigatório",
  },
  shell: {
    primary: "Navegação principal",
    menu: "Menu",
    closeMenu: "Fechar menu",
    unavailable: "Ainda indisponível",
    product: "Produto",
    company: "Empresa",
    legal: "Jurídico",
    footerNav: "Navegação do rodapé",
    headerLanguage: "Idioma no cabeçalho",
    footerLanguage: "Idioma no rodapé",
    founded: "Fundado por",
    built: "Em desenvolvimento por",
    copyright: "Direitos autorais",
    sectionsNote: "As páginas marcadas com um traço estão em desenvolvimento.",
  },
  navigation: {
    home: "Início",
    features: "Recursos",
    roadmap: "Roadmap",
    devlogs: "DevLogs",
    changelog: "Histórico de mudanças",
    about: "Sobre",
    privacy: "Política de privacidade",
    terms: "Termos de uso",
  },
  actions: {
    waitlist: "Entrar na lista de espera",
    film: "Assistir ao filme",
    roadmap: "Ver o roadmap",
    learnMore: "Saiba mais",
    top: "Voltar ao topo",
    readMore: "Ler mais",
    close: "Fechar",
    loading: "Carregando",
  },
  accessibility: {
    skip: "Pular para o conteúdo",
    newTab: "Abre em uma nova aba",
  },
  language: {
    chooser: "Idioma",
    current: "Idioma atual",
    fallback: "Tradução indisponível. Ir para a página inicial em",
  },
  validation: {
    required: "Preencha este campo.",
    invalid: "Confira o valor deste campo.",
  },
  status: {
    prototype: "Protótipo de interface",
    completed: "Concluído",
    next: "Próximo",
    development: "Em desenvolvimento",
    planned: "Planejado",
    implemented: "Implementado",
  },
  metadata: { title: "DevSee — Veja o que os devs criam.", description },
  film: {
    eyebrow: "O FILME DA MARCA",
    heading: "Esta é a DevSee.",
    description:
      "Todo projeto começa em algum lugar. É aqui que começa a nossa jornada.",
    play: "Reproduzir o filme oficial da DevSee",
    label: "Filme oficial da DevSee",
    type: "Filme da marca",
    loading: "Carregando o filme…",
    error:
      "Não foi possível carregar o vídeo. Selecione Reproduzir para tentar novamente.",
  },
  hero: {
    eyebrow: "CONSTRUINDO EM PÚBLICO",
    lead: "Veja o que os",
    emphasis: "devs criam.",
    feedAlt:
      "Feed inicial do DevSee com uma publicação sobre o robô Tiny Rover, sua foto e a navegação do aplicativo.",
    description,
  },
} satisfies Dictionary;
