import { z } from "astro/zod";
import type { Locale } from "../i18n/config.ts";
import { t } from "../i18n/utils.ts";
export const legalTypes = ["privacy", "terms"] as const;
export type LegalType = (typeof legalTypes)[number];
export const legalStates = [
  "draft",
  "underReview",
  "approved",
  "effective",
] as const;
const text = z.string().trim().min(1);
const localized = z.object({ en: text, "pt-br": text });
export const legalContent = z
  .object({
    type: z.enum(legalTypes),
    status: z.enum(legalStates),
    version: text.optional(),
    approvalRef: text.optional(),
    effectiveDate: z.iso.date().optional(),
    modifiedDate: z.iso.date().optional(),
    sections: z
      .array(
        z.object({
          id: z.string().regex(/^[a-z][a-z0-9-]*$/),
          title: localized,
          body: localized,
        }),
      )
      .min(1),
  })
  .superRefine((d, ctx) => {
    if (new Set(d.sections.map((s) => s.id)).size !== d.sections.length)
      ctx.addIssue({
        code: "custom",
        message: "Duplicate section identifier",
        path: ["sections"],
      });
    if (
      (d.status === "approved" || d.status === "effective") &&
      (!d.approvalRef || !d.version)
    )
      ctx.addIssue({
        code: "custom",
        message: "Approved texts need a version and review record",
        path: ["approvalRef"],
      });
    if ((d.status === "effective") !== Boolean(d.effectiveDate))
      ctx.addIssue({
        code: "custom",
        message: "Only effective documents carry an effective date",
        path: ["effectiveDate"],
      });
    if (
      d.effectiveDate &&
      d.effectiveDate > new Date().toISOString().slice(0, 10)
    )
      ctx.addIssue({
        code: "custom",
        message: "Effective date cannot be in the future",
        path: ["effectiveDate"],
      });
    if (
      d.modifiedDate &&
      d.modifiedDate > new Date().toISOString().slice(0, 10)
    )
      ctx.addIssue({
        code: "custom",
        message: "Modification date cannot be in the future",
        path: ["modifiedDate"],
      });
  });
export type LegalContent = z.infer<typeof legalContent>;
export function section(
  id: string,
  enTitle: string,
  ptTitle: string,
  enBody: string,
  ptBody: string,
) {
  return {
    id,
    title: { en: enTitle, "pt-br": ptTitle },
    body: { en: enBody, "pt-br": ptBody },
  };
}
const publicFacts = {
  privacy: legalContent.parse({
    type: "privacy",
    status: "underReview",
    sections: [
      section(
        "scope",
        "Scope",
        "Escopo",
        "This page describes the informational DevSee website and the current state of the Waitlist. The DevSee app is a separate product.",
        "Esta página descreve o site informativo do DevSee e o estado atual da lista de espera. O aplicativo DevSee é um produto separado.",
      ),
      section(
        "waitlist",
        "Waitlist",
        "Lista de espera",
        "Registration is closed. The disabled fields do not collect, send or save email addresses or consent. The website does not send registration or confirmation messages.",
        "As inscrições estão fechadas. Os campos desativados não coletam, enviam nem salvam endereços de e-mail ou consentimento. O site não envia mensagens de inscrição ou confirmação.",
      ),
      section(
        "resources",
        "Resources and storage",
        "Recursos e armazenamento",
        "The current site code does not set cookies, persist preferences in browser storage or load analytics. It serves fonts and the Brand Film from the site itself.",
        "O código atual do site não configura cookies, não grava preferências no armazenamento do navegador e não carrega ferramentas de análise. As fontes e o filme da marca são servidos pelo próprio site.",
      ),
      section(
        "external-links",
        "External links",
        "Links externos",
        "Links to external sites, including Instagram and WebNest, open their respective destinations. Their own privacy information applies when you visit them.",
        "Os links externos, incluindo Instagram e WebNest, abrem seus respectivos destinos. Cada serviço oferece informações sobre privacidade na própria página.",
      ),
      section(
        "updates",
        "Policy review",
        "Revisão da política",
        "The definitive policy will reflect the actual operation of the site and Waitlist after the necessary review.",
        "A política definitiva refletirá o funcionamento real do site e da lista de espera após a revisão necessária.",
      ),
    ],
  }),
  terms: legalContent.parse({
    type: "terms",
    status: "underReview",
    sections: [
      section(
        "scope",
        "Scope and purpose",
        "Escopo e finalidade",
        "The DevSee website explains the project, its current milestone and its planned direction. This page covers the website and the Waitlist.",
        "O site do DevSee apresenta o projeto, seu marco atual e a direção planejada. Esta página abrange o site e a lista de espera.",
      ),
      section(
        "prototype",
        "Prototype and roadmap",
        "Protótipo e roadmap",
        "The v0.1 milestone is a user-interface prototype that runs with local demo data. The APK was distributed as a prototype. Planned milestones describe the direction of the product.",
        "O marco v0.1 é um protótipo de interface que usa dados locais de demonstração. O APK foi distribuído como protótipo. Os marcos planejados descrevem a direção do produto.",
      ),
      section(
        "materials",
        "Brands and materials",
        "Marcas e materiais",
        "The site uses DevSee and WebNest visual assets, institutional content and third-party components. The self-hosted Inter, Sora and JetBrains Mono fonts include their respective Open Font License files.",
        "O site usa ativos visuais DevSee e WebNest, conteúdo institucional e componentes de terceiros. As fontes Inter, Sora e JetBrains Mono são hospedadas no site com seus respectivos arquivos da Open Font License.",
      ),
      section(
        "external-links",
        "External links",
        "Links externos",
        "Some links lead to websites outside DevSee. Each destination may have its own terms and access requirements.",
        "Alguns links levam a sites externos ao DevSee. Cada destino pode ter seus próprios termos e requisitos de acesso.",
      ),
      section(
        "waitlist",
        "Waitlist",
        "Lista de espera",
        "Registration is closed. The website describes possible future invitations. Availability and access will depend on the product and Waitlist when they open.",
        "As inscrições estão fechadas. O site apresenta a possibilidade de convites futuros. A disponibilidade e o acesso dependerão do produto e da lista de espera quando forem abertos.",
      ),
      section(
        "updates",
        "Terms review",
        "Revisão dos termos",
        "The definitive terms will be prepared based on the services the website actually offers and the decisions confirmed during review.",
        "Os termos definitivos serão preparados com base nos serviços que o site realmente oferecer e nas decisões confirmadas na revisão.",
      ),
    ],
  }),
} satisfies Record<LegalType, LegalContent>;
export function visibleDocument(type: LegalType, candidate?: LegalContent) {
  if (!candidate) return publicFacts[type];
  const doc = legalContent.parse(candidate);
  if (doc.type !== type) throw Error("Legal document type mismatch");
  return doc.status === "effective" ? doc : publicFacts[type];
}
export function localizeDocument(doc: LegalContent, locale: Locale) {
  return {
    ...doc,
    title: t(locale, "navigation", doc.type),
    description:
      t(locale, "legal", "scope") + " · " + t(locale, "legal", doc.status),
    sections: doc.sections.map((s) => ({
      id: s.id,
      title: s.title[locale],
      body: s.body[locale],
    })),
  };
}
