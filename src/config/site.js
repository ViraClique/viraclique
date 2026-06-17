export const siteConfig = {
  brand: 'ViraClique',
  whatsappNumber: '55SEUNUMERO',
  whatsappMessage: 'Olá! Conheci a ViraClique e quero saber mais.',
  phoneDisplay: '(11) 98765-4321',
  email: 'oi@viraclique.com.br',
  instagramHandle: '@viraclique',
  website: 'www.viraclique.com.br',
  social: {
    instagram: 'https://instagram.com/SEU_INSTAGRAM',
    linkedin: 'https://linkedin.com/company/SEU_LINKEDIN',
    youtube: 'https://youtube.com/SEU_YOUTUBE',
  },
};

export const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.whatsappMessage,
)}`;
