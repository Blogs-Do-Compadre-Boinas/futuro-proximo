export const LANGS = ['pt', 'en', 'de', 'nl', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'pt';

export const LANG_META: Record<Lang, { label: string; short: string; htmlLang: string; locale: string }> = {
  pt: { label: 'Português', short: 'PT', htmlLang: 'pt-PT', locale: 'pt-PT' },
  en: { label: 'English', short: 'EN', htmlLang: 'en', locale: 'en-GB' },
  de: { label: 'Deutsch', short: 'DE', htmlLang: 'de', locale: 'de-DE' },
  nl: { label: 'Nederlands', short: 'NL', htmlLang: 'nl', locale: 'nl-NL' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es', locale: 'es-ES' },
};

export interface Strings {
  home: string;
  articles: string;
  about: string;
  tagline: string;
  latest: string;
  allArticles: string;
  readArticle: string;
  explore: string;
  minutes: string;
  published: string;
  sources: string;
  related: string;
  backToArticles: string;
  language: string;
  featured: string;
  archiveKicker: string;
  archiveTitle: string;
  archiveIntro: string;
  noPosts: string;
  translationNote: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutLead: string;
  aboutBody1: string;
  aboutBody2: string;
  valuesTitle: string;
  value1Title: string;
  value1Text: string;
  value2Title: string;
  value2Text: string;
  value3Title: string;
  value3Text: string;
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  manifestoQuote: string;
  manifestoBy: string;
  contact: string;
  brandNote: string;
  skip: string;
}

export const UI: Record<Lang, Strings> = {
  pt: {
    home: 'Início',
    articles: 'Análises',
    about: 'Sobre',
    tagline: 'Sinais, ciência e escolhas para ler o que vem a seguir.',
    latest: 'Últimas análises',
    allArticles: 'Todas as análises',
    readArticle: 'Ler análise',
    explore: 'Explorar o arquivo',
    minutes: 'min de leitura',
    published: 'Publicado a',
    sources: 'Fontes e notas',
    related: 'Continue a ler',
    backToArticles: 'Voltar às análises',
    language: 'Idioma',
    featured: 'Em destaque',
    archiveKicker: 'Arquivo',
    archiveTitle: 'Todas as análises',
    archiveIntro: 'Tecnologia, clima, saúde e trabalho, com evidência e consequências.',
    noPosts: 'Ainda não há análises neste idioma.',
    translationNote: 'Esta análise também existe em',
    aboutKicker: 'Quem somos',
    aboutTitle: 'O futuro não é um lugar. É uma decisão.',
    aboutLead:
      'Futuro Próximo é uma revista de ciência, tecnologia e análise longa para quem quer entender o que vem a seguir.',
    aboutBody1:
      'Publicamos textos que distinguem evidência de especulação, mostram o que está em jogo e nomeiam as consequências. Não fazemos campanha por partidos nem transformamos a incerteza em espetáculo.',
    aboutBody2:
      'Cada análise é preparada com fontes verificáveis e escrita em português de Portugal. Quando não sabemos, dizemos que não sabemos.',
    valuesTitle: 'Como trabalhamos',
    value1Title: 'Com fontes',
    value1Text: 'Uma afirmação sem origem é apenas uma versão.',
    value2Title: 'Sem propaganda',
    value2Text: 'Não há lugar para palavras de ordem disfarçadas de análise.',
    value3Title: 'Com evidência',
    value3Text: 'Uma boa previsão é a que sobrevive ao escrutínio dos dados.',
    heroKicker: 'Futuro e ciência',
    heroTitle: 'O futuro já começou. A questão é quem o desenha.',
    heroLead: 'Tecnologia, clima, saúde e trabalho, com evidência e consequências.',
    manifestoQuote:
      'O futuro não se prevê. Prepara-se.',
    manifestoBy: 'Caderno de sinais, Futuro Próximo',
    contact: 'Contacto',
    brandNote: 'Um portal editorial da Compadre Boinas.',
    skip: 'Saltar para o conteúdo',
  },
  en: {
    home: 'Home',
    articles: 'Analysis',
    about: 'About',
    tagline: 'Signals, science and choices to read what comes next.',
    latest: 'Latest analysis',
    allArticles: 'All analysis',
    readArticle: 'Read analysis',
    explore: 'Browse the archive',
    minutes: 'min read',
    published: 'Published',
    sources: 'Sources and notes',
    related: 'Keep reading',
    backToArticles: 'Back to analysis',
    language: 'Language',
    featured: 'Featured',
    archiveKicker: 'Archive',
    archiveTitle: 'All analysis',
    archiveIntro: 'Technology, climate, health and work, with evidence and consequences.',
    noPosts: 'No analysis in this language yet.',
    translationNote: 'This analysis is also available in',
    aboutKicker: 'About us',
    aboutTitle: 'The future is not a place. It is a decision.',
    aboutLead:
      'Futuro Próximo is a magazine of science, technology and long-form analysis for readers who want to understand what comes next.',
    aboutBody1:
      'We publish texts that separate evidence from speculation, show what is at stake and name the consequences. We do not campaign for parties or turn uncertainty into a spectacle.',
    aboutBody2:
      'Every analysis is prepared with verifiable sources and written with care. When we do not know something, we say so.',
    valuesTitle: 'How we work',
    value1Title: 'With sources',
    value1Text: 'A claim without an origin is just a version.',
    value2Title: 'No propaganda',
    value2Text: 'There is no room for slogans disguised as analysis.',
    value3Title: 'With evidence',
    value3Text: 'A good forecast is one that survives scrutiny of the data.',
    heroKicker: 'Future and science',
    heroTitle: 'The future has already begun. The question is who designs it.',
    heroLead: 'Technology, climate, health and work, with evidence and consequences.',
    manifestoQuote:
      'The future is not predicted. It is prepared.',
    manifestoBy: 'Signals notebook, Futuro Próximo',
    contact: 'Contact',
    brandNote: 'An editorial portal by Compadre Boinas.',
    skip: 'Skip to content',
  },
  de: {
    home: 'Start',
    articles: 'Analysen',
    about: 'Über uns',
    tagline: 'Signale, Wissenschaft und Entscheidungen, um zu lesen, was als Nächstes kommt.',
    latest: 'Neueste Analysen',
    allArticles: 'Alle Analysen',
    readArticle: 'Analyse lesen',
    explore: 'Zum Archiv',
    minutes: 'Min. Lesezeit',
    published: 'Veröffentlicht am',
    sources: 'Quellen und Notizen',
    related: 'Weiterlesen',
    backToArticles: 'Zurück zu den Analysen',
    language: 'Sprache',
    featured: 'Empfohlen',
    archiveKicker: 'Archiv',
    archiveTitle: 'Alle Analysen',
    archiveIntro: 'Technologie, Klima, Gesundheit und Arbeit, mit Belegen und Folgen.',
    noPosts: 'Noch keine Analysen in dieser Sprache.',
    translationNote: 'Diese Analyse ist auch verfügbar in',
    aboutKicker: 'Über uns',
    aboutTitle: 'Die Zukunft ist kein Ort. Sie ist eine Entscheidung.',
    aboutLead:
      'Futuro Próximo ist ein Magazin für Wissenschaft, Technologie und lange Analysen für Leserinnen und Leser, die verstehen wollen, was als Nächstes kommt.',
    aboutBody1:
      'Wir veröffentlichen Texte, die Belege von Spekulation trennen, benennen, was auf dem Spiel steht, und die Folgen nennen. Wir machen keine Parteikampagne und verwandeln Unsicherheit nicht in ein Spektakel.',
    aboutBody2:
      'Jede Analyse wird mit überprüfbaren Quellen vorbereitet und sorgfältig geschrieben. Wenn wir etwas nicht wissen, sagen wir es.',
    valuesTitle: 'Wie wir arbeiten',
    value1Title: 'Mit Quellen',
    value1Text: 'Eine Behauptung ohne Herkunft ist nur eine Version.',
    value2Title: 'Keine Propaganda',
    value2Text: 'Parolen, die sich als Analyse verkleiden, haben hier keinen Platz.',
    value3Title: 'Mit Belegen',
    value3Text: 'Eine gute Prognose übersteht die Prüfung der Daten.',
    heroKicker: 'Zukunft und Wissenschaft',
    heroTitle: 'Die Zukunft hat begonnen. Die Frage ist, wer sie gestaltet.',
    heroLead: 'Technologie, Klima, Gesundheit und Arbeit, mit Belegen und Folgen.',
    manifestoQuote:
      'Die Zukunft sagt man nicht voraus. Man bereitet sie vor.',
    manifestoBy: 'Signalbuch, Futuro Próximo',
    contact: 'Kontakt',
    brandNote: 'Ein redaktionelles Portal von Compadre Boinas.',
    skip: 'Zum Inhalt springen',
  },
  nl: {
    home: 'Start',
    articles: 'Analyses',
    about: 'Over ons',
    tagline: 'Signalen, wetenschap en keuzes om te lezen wat komen gaat.',
    latest: 'Nieuwste analyses',
    allArticles: 'Alle analyses',
    readArticle: 'Lees analyse',
    explore: 'Naar het archief',
    minutes: 'min leestijd',
    published: 'Gepubliceerd op',
    sources: 'Bronnen en notities',
    related: 'Verder lezen',
    backToArticles: 'Terug naar analyses',
    language: 'Taal',
    featured: 'Uitgelicht',
    archiveKicker: 'Archief',
    archiveTitle: 'Alle analyses',
    archiveIntro: 'Technologie, klimaat, gezondheid en werk, met bewijs en gevolgen.',
    noPosts: 'Nog geen analyses in deze taal.',
    translationNote: 'Deze analyse is ook beschikbaar in',
    aboutKicker: 'Over ons',
    aboutTitle: 'De toekomst is geen plek. Het is een beslissing.',
    aboutLead:
      'Futuro Próximo is een tijdschrift voor wetenschap, technologie en lange analyses voor lezers die willen begrijpen wat komen gaat.',
    aboutBody1:
      'We publiceren teksten die bewijs van speculatie scheiden, benoemen wat op het spel staat en de gevolgen noemen. We voeren geen partijcampagne en maken van onzekerheid geen spektakel.',
    aboutBody2:
      'Elke analyse wordt met controleerbare bronnen voorbereid en zorgvuldig geschreven. Als we iets niet weten, zeggen we dat.',
    valuesTitle: 'Hoe we werken',
    value1Title: 'Met bronnen',
    value1Text: 'Een bewering zonder herkomst is alleen een versie.',
    value2Title: 'Geen propaganda',
    value2Text: 'Er is geen plaats voor leuzen vermomd als analyse.',
    value3Title: 'Met bewijs',
    value3Text: 'Een goede voorspelling overleeft de toets van de data.',
    heroKicker: 'Toekomst en wetenschap',
    heroTitle: 'De toekomst is al begonnen. De vraag is wie haar ontwerpt.',
    heroLead: 'Technologie, klimaat, gezondheid en werk, met bewijs en gevolgen.',
    manifestoQuote:
      'De toekomst voorspel je niet. Die bereid je voor.',
    manifestoBy: 'Signaalboek, Futuro Próximo',
    contact: 'Contact',
    brandNote: 'Een redactioneel portaal van Compadre Boinas.',
    skip: 'Naar de inhoud',
  },
  es: {
    home: 'Inicio',
    articles: 'Análisis',
    about: 'Sobre nosotros',
    tagline: 'Señales, ciencia y decisiones para leer lo que viene.',
    latest: 'Últimos análisis',
    allArticles: 'Todos los análisis',
    readArticle: 'Leer análisis',
    explore: 'Explorar el archivo',
    minutes: 'min de lectura',
    published: 'Publicado el',
    sources: 'Fuentes y notas',
    related: 'Seguir leyendo',
    backToArticles: 'Volver a los análisis',
    language: 'Idioma',
    featured: 'Destacado',
    archiveKicker: 'Archivo',
    archiveTitle: 'Todos los análisis',
    archiveIntro: 'Tecnología, clima, salud y trabajo, con evidencia y consecuencias.',
    noPosts: 'Todavía no hay análisis en este idioma.',
    translationNote: 'Este análisis también está disponible en',
    aboutKicker: 'Quiénes somos',
    aboutTitle: 'El futuro no es un lugar. Es una decisión.',
    aboutLead:
      'Futuro Próximo es una revista de ciencia, tecnología y análisis largo para quien quiere entender lo que viene.',
    aboutBody1:
      'Publicamos textos que distinguen evidencia de especulación, muestran lo que está en juego y nombran las consecuencias. No hacemos campaña por partidos ni convertimos la incertidumbre en espectáculo.',
    aboutBody2:
      'Cada análisis se prepara con fuentes verificables y se escribe con cuidado. Cuando no sabemos algo, lo decimos.',
    valuesTitle: 'Cómo trabajamos',
    value1Title: 'Con fuentes',
    value1Text: 'Una afirmación sin origen es solo una versión.',
    value2Title: 'Sin propaganda',
    value2Text: 'No hay lugar para consignas disfrazadas de análisis.',
    value3Title: 'Con evidencia',
    value3Text: 'Una buena previsión es la que sobrevive al escrutinio de los datos.',
    heroKicker: 'Futuro y ciencia',
    heroTitle: 'El futuro ya ha comenzado. La pregunta es quién lo diseña.',
    heroLead: 'Tecnología, clima, salud y trabajo, con evidencia y consecuencias.',
    manifestoQuote:
      'El futuro no se predice. Se prepara.',
    manifestoBy: 'Cuaderno de señales, Futuro Próximo',
    contact: 'Contacto',
    brandNote: 'Un portal editorial de Compadre Boinas.',
    skip: 'Saltar al contenido',
  },
};

export function t(lang: Lang): Strings {
  return UI[lang] || UI.pt;
}

export function homePath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/' : `/${lang}/`;
}

export function articlesPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/artigos/' : `/${lang}/artigos/`;
}

export function aboutPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/sobre/' : `/${lang}/sobre/`;
}

export function articlePath(lang: Lang, slug: string): string {
  return lang === DEFAULT_LANG ? `/artigos/${slug}/` : `/${lang}/artigos/${slug}/`;
}
