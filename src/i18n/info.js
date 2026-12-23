// Paginas institucionales (sobre mi, contacto, privacidad y terminos) en ES y EN.
// El contacto usa "contacto-web" porque /contacto/ ya es otra aplicacion en el hosting.
export const infoSlugs = {
  es: { about: 'sobre-mi', contact: 'contacto-web', privacy: 'privacidad', terms: 'terminos' },
  en: { about: 'about', contact: 'contact', privacy: 'privacy', terms: 'terms' },
};

export const infoLabels = {
  es: { about: 'Sobre mí', contact: 'Contacto', privacy: 'Privacidad', terms: 'Términos' },
  en: { about: 'About', contact: 'Contact', privacy: 'Privacy', terms: 'Terms' },
};

export const infoHref = (base, lang, key) => `${base}${lang === 'en' ? '/en' : ''}/${infoSlugs[lang][key]}/`;

export function infoPages(t) {
  const en = t.lang === 'en';
  const l = infoLabels[t.lang];
  return {
    about: {
      h1: en ? 'About Gustavo Bentancor' : 'Sobre Gustavo Bentancor',
      description: t.meta.description,
      sections: [{ h: t.story.title, p: t.story.paragraphs }],
    },
    contact: {
      h1: en ? 'Contact Gustavo Bentancor' : 'Contacto de Gustavo Bentancor',
      description: en
        ? 'How to contact Gustavo Bentancor, freelance web developer in Montevideo: form, email or LinkedIn.'
        : 'Cómo contactar a Gustavo Bentancor, desarrollador web freelance en Montevideo: formulario, email o LinkedIn.',
      sections: [{ h: l.contact, p: [t.contact.text, en ? 'Based in Montevideo, Uruguay.' : 'Trabajo desde Montevideo, Uruguay.'] }],
    },
    privacy: en
      ? {
          h1: 'Privacy policy',
          description: 'What data gustavobentancor.com collects, what it is used for and who processes it.',
          sections: [
            { h: 'Who is responsible', p: ['Gustavo Bentancor, Montevideo, Uruguay. You can write to me using the details on the contact page.'] },
            { h: 'Contact and project assessment forms', p: ['I receive what you type (name, email, phone and message) by email, together with your IP address and the date, and use it only to reply to you. To limit abuse, the server keeps a hashed version of the IP address temporarily. The forms may use Cloudflare Turnstile to check that the sender is a person.'] },
            { h: 'AI assistant', p: ['What you type in the chat is sent to a Cloudflare service and processed with Anthropic models to generate the answer. A per-IP message counter is kept for up to two days. Please do not type sensitive data in the chat.'] },
            { h: 'Analytics', p: ['This site uses Google Analytics, which sets cookies and collects usage data such as pages visited and device type. You can block cookies in your browser.'] },
            { h: 'Your rights', p: ['You can ask me to access, correct or delete your data (Uruguayan Law 18.331).'] },
          ],
        }
      : {
          h1: 'Política de privacidad',
          description: 'Qué datos recoge gustavobentancor.com, para qué se usan y quién los procesa.',
          sections: [
            { h: 'Responsable', p: ['Gustavo Bentancor, Montevideo, Uruguay. Puedes escribirme con los datos de la página de contacto.'] },
            { h: 'Formularios de contacto y evaluación', p: ['Recibo por email lo que escribes (nombre, email, teléfono y mensaje), junto con tu dirección IP y la fecha, y lo uso solo para responderte. Para limitar abusos, el servidor guarda por un tiempo una versión cifrada (hash) de la IP. Los formularios pueden usar Cloudflare Turnstile para comprobar que quien envía es una persona.'] },
            { h: 'Asistente de IA', p: ['Lo que escribes en el chat se envía a un servicio en Cloudflare y se procesa con modelos de Anthropic para generar la respuesta. Se guarda un contador de mensajes por IP durante un máximo de dos días. No escribas datos sensibles en el chat.'] },
            { h: 'Analítica', p: ['El sitio usa Google Analytics, que instala cookies y recoge datos de uso, como las páginas visitadas y el tipo de dispositivo. Puedes bloquear las cookies desde tu navegador.'] },
            { h: 'Tus derechos', p: ['Puedes pedirme acceder a tus datos, corregirlos o eliminarlos (Ley 18.331 de Uruguay).'] },
          ],
        },
    terms: en
      ? {
          h1: 'Terms of use',
          description: 'Terms of use of gustavobentancor.com.',
          sections: [
            { h: 'About this site', p: ['This is the portfolio of Gustavo Bentancor. Its content is informational and does not by itself constitute a binding offer: the scope, price and deadlines of each job are agreed in a written proposal.'] },
            { h: 'Demos and projects', p: ['Demos use fictional brands. Client names and logos belong to their owners.'] },
            { h: 'AI assistant', p: ['The chat answers automatically and can be wrong. Confirm anything important with me directly.'] },
            { h: 'Content', p: ['Texts, design and images belong to their authors. Ask before reusing them.'] },
          ],
        }
      : {
          h1: 'Términos de uso',
          description: 'Términos de uso de gustavobentancor.com.',
          sections: [
            { h: 'Sobre este sitio', p: ['Es el portfolio de Gustavo Bentancor. Su contenido es informativo y no constituye por sí mismo una oferta vinculante: el alcance, el precio y los plazos de cada trabajo se acuerdan en una propuesta escrita.'] },
            { h: 'Demos y proyectos', p: ['Las demos usan marcas ficticias. Los nombres y logos de clientes pertenecen a sus titulares.'] },
            { h: 'Asistente de IA', p: ['El chat responde de forma automática y puede equivocarse. Confirma conmigo cualquier dato importante.'] },
            { h: 'Contenido', p: ['Los textos, el diseño y las imágenes pertenecen a sus autores. Consulta antes de reutilizarlos.'] },
          ],
        },
  };
}
