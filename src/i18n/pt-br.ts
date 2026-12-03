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
  about: {
    eyebrow: "POR QUE ESTAMOS CRIANDO A DEVSEE",
    heading: "Grandes coisas são construídas em conjunto.",
    description:
      "Da sua primeira linha de código à sua próxima grande ideia, a DevSee é um lugar para compartilhar essa jornada.",
    closing: "Habilidades diferentes. Ideias diferentes.",
    community: "Uma comunidade.",
  },
  audiences: {
    developers: "Desenvolvedores",
    developersBody:
      "Crie software, compartilhe código e conheça outras formas de resolver problemas com quem também gosta de desenvolver.",
    developersAlt:
      "Ilustração de uma pessoa com fones de ouvido programando em uma estação com luz roxa.",
    makers: "Makers",
    makersBody:
      "Tire ideias do papel com eletrônica, robótica e hardware. Experimente, monte e teste na bancada.",
    makersAlt:
      "Ilustração de uma pessoa conectando fios de um pequeno robô com rodas em uma bancada iluminada de azul.",
    learners: "Aprendizes",
    learnersBody:
      "Explore novas tecnologias, registre o que aprendeu e acompanhe as descobertas de quem também está aprendendo.",
    learnersAlt:
      "Ilustração de uma pessoa tomando notas ao lado de livros de programação e um notebook, sob luz verde-menta.",
  },
  features: {
    eyebrow: "A EXPERIÊNCIA DEVSEE",
    heading: "Muito mais que um feed.",
    description:
      "Tudo para descobrir, compartilhar e documentar o que você está criando.",
    action: "Explore todos os recursos",
    projects: "Projetos",
    projectsBody:
      "Dê espaço às suas ideias. Descubra projetos e acompanhe o caminho de cada um, do primeiro protótipo à próxima conquista.",
    projectsAlt: "Cartão do projeto Caderno do Rio no protótipo.",
    devlogs: "DevLogs",
    devlogsBody:
      "Cada projeto tem uma história. Registre o processo, compartilhe marcos e mostre como o trabalho evolui.",
    devlogsAlt:
      "Linha do tempo de desenvolvimento com o painel de umidade e o primeiro teste da bomba.",
    code: "Compartilhamento de código",
    codeBody:
      "Compartilhe código, explique suas escolhas e descubra como outras pessoas resolvem problemas parecidos.",
    codeAlt: "Trecho de uma publicação com código em Dart.",
    feed: "Feed social",
    feedBody:
      "Acompanhe o que outras pessoas estão criando, de pequenos experimentos a projetos ambiciosos.",
    feedAlt: "Feed For You com uma publicação de Rafa Nunes.",
    explore: "Explorar",
    exploreBody:
      "Encontre projetos, tecnologias e ideias que inspirem sua próxima criação.",
    exploreAlt:
      "Projetos em destaque na tela Explorar, incluindo o robô Tiny Rover.",
    community: "Comunidade",
    communityBody:
      "Conheça desenvolvedores, makers e aprendizes que compartilham sua curiosidade e vontade de criar.",
    communityAlt:
      "Apresentação de Lia Torres em um perfil demonstrativo do protótipo.",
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
