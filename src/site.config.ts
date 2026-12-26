/** Alle klantgegevens en instellingen op één plek. */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://oh-mydog.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://oh-my-dog.nick-c6f.workers.dev',
  /** Bij de livegang op true zetten: dan test de klikronde het echte domein en mag Google de site indexeren */
  live: false,
  name: 'Oh! My Dog',
  description: 'Hondentrimsalon Oh! My Dog van Leen Van Noten in Kalmthout: trimmen, knippen, scheren, wassen en ontwollen. Bekijk de richtprijs voor jouw hond.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  contact: {
    person: 'Leen Van Noten',
    email: 'leen@oh-mydog.be',
    phone: '0473 22 23 50',
    address: { street: 'Brasschaatsteenweg 236', postalCode: '2920', city: 'Kalmthout', country: 'BE' },
    vat: 'BE0647.836.670',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Over ons', href: '/#over-ons' },
    { label: 'Impressie', href: '/#impressie' },
    { label: 'Prijzen', href: '/#prijzen' },
  ],
  headerCta: { label: 'Maak een afspraak', href: '/#contact' } as { label: string; href: string } | null,

  /**
   * Bezoekersstatistieken gebeuren via Cloudflare Web Analytics (zonder cookies).
   * Allebei leeg = geen trackers en geen cookiebanner.
   */
  analytics: { ga4Id: '', metaPixelId: '' },

  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-26',
    embeds: [] as ('youtube' | 'maps')[],
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
