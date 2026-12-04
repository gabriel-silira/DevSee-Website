import { section } from "../data/legal.ts";
export const internalTopics = {
  privacy: [
    section(
      "controller",
      "Controller and contact",
      "Controlador e contato",
      "Internal review: confirm the responsible party and the public privacy channel.",
      "Revisão interna: confirmar quem responde pelo tratamento e qual canal de privacidade será publicado.",
    ),
    section(
      "data-purposes",
      "Data, purposes and legal bases",
      "Dados, finalidades e bases legais",
      "Map each production field to its purpose, necessity and reviewed legal basis. Record how communications preferences will be managed.",
      "Relacionar cada campo de produção à sua finalidade, necessidade e base legal revisada. Registrar a gestão de preferências de comunicação.",
    ),
    section(
      "providers",
      "Providers and transfers",
      "Fornecedores e transferências",
      "Verify hosting logs, database regions, email delivery and any recipients or international transfers before writing this section.",
      "Verificar logs da hospedagem, regiões do banco, envio de e-mails e eventuais destinatários ou transferências internacionais.",
    ),
    section(
      "retention",
      "Retention, deletion and security",
      "Retenção, exclusão e segurança",
      "Document retention and deletion by system. Confirm access controls, backups and incident procedures before describing safeguards.",
      "Documentar retenção e exclusão por sistema. Confirmar controles de acesso, cópias de segurança e procedimentos de incidentes.",
    ),
    section(
      "rights",
      "Rights requests and age-related rules",
      "Solicitações de direitos e regras de idade",
      "Confirm the rights request process and the assessment of children and adolescents before approving public language.",
      "Confirmar o fluxo de solicitações e a avaliação sobre crianças e adolescentes antes de aprovar o texto público.",
    ),
  ],
  terms: [
    section(
      "use",
      "Website use",
      "Uso do site",
      "Internal review: assess which rules match the site's actual functionality and approved materials.",
      "Revisão interna: avaliar quais regras correspondem às funções reais do site e aos materiais aprovados.",
    ),
    section(
      "availability",
      "Availability and content changes",
      "Disponibilidade e mudanças de conteúdo",
      "Confirm the intended service scope and review the wording about changes and site availability.",
      "Confirmar o escopo do serviço e revisar a redação sobre mudanças e disponibilidade.",
    ),
    section(
      "participation",
      "Future Waitlist participation",
      "Participação futura na lista de espera",
      "Confirm actual invitation, cancellation and communication flows after implementation.",
      "Confirmar os fluxos reais de convite, cancelamento e comunicação após a implementação.",
    ),
    section(
      "legal-review",
      "Applicable provisions and contact",
      "Disposições aplicáveis e contato",
      "Confirm the website operator, contact and applicable provisions with the reviewer. Keep open jurisdiction, age and consumer questions here.",
      "Confirmar com a revisão quem opera o site, o contato e as disposições aplicáveis. Manter em aberto jurisdição, idade e questões de consumo.",
    ),
  ],
} as const;
