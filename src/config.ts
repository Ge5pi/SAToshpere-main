/**
 * Контакты и настройки лендинга.
 */

export interface ContactsConfig {
  whatsapp: string;
  telegram: string;
  instagram: string;
  email: string;
}

export const CONTACTS: ContactsConfig = {
  /** Только цифры: 77770741995 */
  whatsapp: '77770741995',
  telegram: '',
  instagram: '',
  email: '',
};

/** Канонический адрес сайта для SEO: sitemap, canonical, og:url. */
export const SITE_URL = 'https://www.satosphere.site';

/** ID Google Ads и метка конверсии (заявка = клик в WhatsApp). */
export const ADS = {
  conversionId: 'AW-17664583252',
  conversionLabel: '4MbXCNe-i7AdENTMkOdB',
} as const;
