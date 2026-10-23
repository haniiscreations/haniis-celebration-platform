export const COMPANY_INFO = {
  name: 'Haniis Creations Pvt. Ltd.',
  legalName: 'Haniis Creations Pvt. Ltd.',
  tagline: 'One Stop Solution for Every Celebration',
  shortDescription: 'One Stop Solution for Every Celebration — End-to-end event management, bespoke decoration, designer couture, and celebration planning in Hyderabad and across Telangana & Andhra Pradesh.',
  address: {
    line1: 'HIG15, Ground floor, PHASE 9',
    area: 'KPHB Colony',
    city: 'Hyderabad',
    state: 'Telangana',
    postalCode: '500085',
    country: 'India',
    formatted: 'HIG15, Ground floor, PHASE 9, KPHB Colony, Hyderabad 500085, India.'
  },
  contact: {
    email: 'haniiscreationspvtltd@gmail.com',
    primaryPhone: '+91 7799512357',
    secondaryPhone: '+91 7674045621',
    phone: '+91 7799512357',
    phones: ['+91 7799512357', '+91 7674045621'],
    whatsapp: process.env.NEXT_PUBLIC_COMPANY_WHATSAPP || '+91 7799512357',
  },
  socialLinks: {
    instagram: 'https://instagram.com/haniiscreations',
    facebook: 'https://facebook.com/haniiscreations',
    youtube: 'https://youtube.com/haniiscreations'
  },
  phone: '+91 7799512357',
  secondaryPhone: '+91 7674045621',
  email: 'haniiscreationspvtltd@gmail.com',
  whatsapp: process.env.NEXT_PUBLIC_COMPANY_WHATSAPP || '+91 7799512357',
};

export const company = COMPANY_INFO;

