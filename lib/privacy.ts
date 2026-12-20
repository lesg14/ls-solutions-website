import type { Locale } from "@/lib/i18n"

type PrivacyCopy = {
  title: string
  updated: string
  sections: { title: string; paragraphs: string[] }[]
  contactLink: string
}

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  es: {
    title: "Política de privacidad",
    updated: "Última actualización: 19 de diciembre de 2026",
    sections: [
      {
        title: "1. Información general",
        paragraphs: [
          "LS Solutions utiliza este sitio para presentar servicios, proyectos y futuras ofertas de productos. Esta política explica qué información se procesa cuando navegas o utilizas los canales de contacto disponibles.",
        ],
      },
      {
        title: "2. Datos del formulario de contacto",
        paragraphs: [
          "El formulario prepara un mensaje con el nombre, servicio de interés y texto que escribas. El sitio no envía ni almacena esos datos en un servidor propio: abre WhatsApp para que revises el mensaje y decidas si deseas enviarlo.",
          "Una vez enviado, WhatsApp procesa la información conforme a sus propias políticas. Utilizamos el contenido recibido únicamente para atender tu consulta, preparar cotizaciones o prestar el servicio solicitado.",
        ],
      },
      {
        title: "3. Analítica y preferencias",
        paragraphs: [
          "El sitio usa Vercel Web Analytics para medir visitas, navegación y eventos de conversión, como la intención de abrir WhatsApp o fallos al cargar el catálogo. Estos eventos no incluyen el nombre ni el contenido escrito en el formulario.",
          "El idioma y el tema visual se guardan en el almacenamiento local de tu navegador para recordar tus preferencias. Puedes eliminarlos desde la configuración de tu navegador. No usamos cookies propias con fines publicitarios.",
        ],
      },
      {
        title: "4. Catálogo y terceros",
        paragraphs: [
          "Cuando el catálogo esté habilitado, la información pública de productos se cargará desde Supabase. El sitio permite enlaces a WhatsApp, Instagram, Facebook y proyectos externos; cada tercero aplica sus propias políticas de privacidad.",
        ],
      },
      {
        title: "5. Reseñas de clientes",
        paragraphs: [
          "Si publicas una reseña, guardamos en Supabase tu nombre, calificación, comentario, servicio recibido y fecha. Estos datos se muestran públicamente en el sitio con tu autorización.",
          "No incluyas datos privados en el comentario. Puedes pedirnos que corrijamos o eliminemos tu reseña en cualquier momento.",
        ],
      },
      {
        title: "6. Derechos y contacto",
        paragraphs: [
          "Puedes solicitar acceso, corrección o eliminación de información que nos hayas proporcionado directamente por WhatsApp. También puedes retirar tu consentimiento para futuras comunicaciones.",
        ],
      },
    ],
    contactLink: "Contactar a LS Solutions en Instagram",
  },
  en: {
    title: "Privacy policy",
    updated: "Last updated: December 19, 2026",
    sections: [
      {
        title: "1. General information",
        paragraphs: [
          "LS Solutions uses this site to present services, projects, and future product offers. This policy explains what information is processed when you browse or use the available contact channels.",
        ],
      },
      {
        title: "2. Contact form data",
        paragraphs: [
          "The form prepares a message with the name, service of interest, and text you enter. The site does not send or store that data on a server of its own: it opens WhatsApp so you can review the message and decide whether to send it.",
          "Once sent, WhatsApp processes the information under its own policies. We use the content we receive only to answer your inquiry, prepare quotes, or provide the requested service.",
        ],
      },
      {
        title: "3. Analytics and preferences",
        paragraphs: [
          "The site uses Vercel Web Analytics to measure visits, navigation, and conversion events, such as the intent to open WhatsApp or failures loading the catalog. These events do not include the name or content entered in the form.",
          "Your language and visual theme are saved in your browser's local storage to remember your preferences. You can delete them from your browser settings. We do not use our own cookies for advertising purposes.",
        ],
      },
      {
        title: "4. Catalog and third parties",
        paragraphs: [
          "When the catalog is enabled, public product information will be loaded from Supabase. The site links to WhatsApp, Instagram, Facebook, and external projects; each third party applies its own privacy policies.",
        ],
      },
      {
        title: "5. Customer reviews",
        paragraphs: [
          "If you publish a review, we store your name, rating, comment, service received, and the date in Supabase. This data is shown publicly on the site with your authorization.",
          "Do not include private information in your comment. You can ask us to correct or delete your review at any time.",
        ],
      },
      {
        title: "6. Rights and contact",
        paragraphs: [
          "You can request access to, correction of, or deletion of information you have given us directly through WhatsApp. You can also withdraw your consent to future communications.",
        ],
      },
    ],
    contactLink: "Contact LS Solutions on Instagram",
  },
  fr: {
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour : 19 décembre 2026",
    sections: [
      {
        title: "1. Informations générales",
        paragraphs: [
          "LS Solutions utilise ce site pour présenter ses services, ses projets et de futures offres de produits. Cette politique explique quelles informations sont traitées lorsque vous naviguez ou utilisez les canaux de contact disponibles.",
        ],
      },
      {
        title: "2. Données du formulaire de contact",
        paragraphs: [
          "Le formulaire prépare un message avec le nom, le service souhaité et le texte que vous saisissez. Le site n'envoie ni ne stocke ces données sur son propre serveur : il ouvre WhatsApp pour que vous puissiez relire le message et décider de l'envoyer.",
          "Une fois le message envoyé, WhatsApp traite les informations selon ses propres politiques. Nous utilisons le contenu reçu uniquement pour répondre à votre demande, préparer des devis ou fournir le service demandé.",
        ],
      },
      {
        title: "3. Mesure d'audience et préférences",
        paragraphs: [
          "Le site utilise Vercel Web Analytics pour mesurer les visites, la navigation et les événements de conversion, comme l'intention d'ouvrir WhatsApp ou les échecs de chargement du catalogue. Ces événements n'incluent ni le nom ni le contenu saisi dans le formulaire.",
          "La langue et le thème visuel sont enregistrés dans le stockage local de votre navigateur afin de mémoriser vos préférences. Vous pouvez les supprimer depuis les paramètres de votre navigateur. Nous n'utilisons pas nos propres cookies à des fins publicitaires.",
        ],
      },
      {
        title: "4. Catalogue et tiers",
        paragraphs: [
          "Lorsque le catalogue sera activé, les informations publiques sur les produits seront chargées depuis Supabase. Le site propose des liens vers WhatsApp, Instagram, Facebook et des projets externes ; chaque tiers applique ses propres politiques de confidentialité.",
        ],
      },
      {
        title: "5. Avis des clients",
        paragraphs: [
          "Si vous publiez un avis, nous enregistrons dans Supabase votre nom, votre note, votre commentaire, le service reçu et la date. Ces données sont affichées publiquement sur le site avec votre autorisation.",
          "N'incluez pas d'informations privées dans votre commentaire. Vous pouvez nous demander de corriger ou de supprimer votre avis à tout moment.",
        ],
      },
      {
        title: "6. Droits et contact",
        paragraphs: [
          "Vous pouvez demander l'accès, la correction ou la suppression des informations que vous nous avez fournies directement par WhatsApp. Vous pouvez également retirer votre consentement à de futures communications.",
        ],
      },
    ],
    contactLink: "Contacter LS Solutions sur Instagram",
  },
}
