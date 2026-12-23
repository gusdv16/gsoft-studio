// Version Markdown de la home, para agentes que piden Accept: text/markdown.
import { infoHref, infoLabels } from '../i18n/info.js';
const CANON = 'https://gustavobentancor.com';

export function homeMarkdown(t) {
  const lang = t.lang;
  const home = `${CANON}${lang === 'en' ? '/en/' : '/'}`;
  const out = [
    `# ${t.meta.title}`,
    t.meta.description,
    `## ${t.story.title}`,
    ...t.story.paragraphs,
    `## ${t.services.title}`,
    t.services.items.map((x) => `- [${x.title}](${home}servicios/${x.slug}/): ${x.text}`).join('\n'),
    `## ${t.projects.title}`,
    `[${t.projects.kicker}](${home}proyectos/)`,
    `## ${t.contact.title}`,
    t.contact.text,
    `- [${infoLabels[lang].contact}](${infoHref(CANON, lang, 'contact')})\n- [LinkedIn](${t.linkedin})\n- [GitHub](${t.github})`,
    Object.keys(infoLabels[lang]).map((k) => `[${infoLabels[lang][k]}](${infoHref(CANON, lang, k)})`).join(' · '),
  ];
  return new Response(out.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
