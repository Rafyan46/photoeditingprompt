// Interface wording. The site is English only.

export const LANGS = [{ code: 'en', native: 'English', html: 'en' }] as const;
export type Lang = (typeof LANGS)[number]['code'];

const en = {
  home: 'Home', trending: 'Trending', festivals: 'Festivals', collections: 'Collections', categories: 'Categories',
  heroTitle: 'Free Photo Editing Prompts for ChatGPT & Gemini',
  heroLead: 'Asks AI to keep your face · Search → Copy → Paste',
  search: 'Search couple, GTA 6…', searchBtn: 'Search',
  newest: 'Newest prompts', browse: 'Browse by collection', all: 'See all',
  copy: 'Copy prompt', copied: 'Copied', open: 'Open prompt',
  how: 'How to use a prompt',
  step1: 'Pick your options and tap Copy prompt.',
  step2: 'Open ChatGPT or Gemini and upload a clear, front-facing photo.',
  step3: 'Paste the prompt and send. Run it again if the first result is off.',
  faq: 'Questions and answers', prompts: 'prompts', noResults: 'No prompts match that search.',
  worksWith: 'ChatGPT · Gemini', tested: 'Tested', sample: 'Before / after',
  before: 'Before', after: 'After',
  customise: 'Customise', customiseHint: 'change the look',
  viewFull: 'View full prompt', hideFull: 'Hide full prompt', pasteHint: 'Just tap Copy and paste it with your photo. You do not need to read it.',
  promptsEnglish: '',
  footNote: 'Prompts on this site are original and free to use for your own photos.',
  about: 'About', contact: 'Contact', privacy: 'Privacy Policy', terms: 'Terms', language: 'Language',
};
export const T = { en };
