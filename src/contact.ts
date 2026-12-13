// Public business details shared by contact links, addresses and search metadata.
export const COMPANY_NAME = 'Sjimnz Construction LLC';
const phoneDigits = '12158003372';
export const PHONE_NUMBER = '+1 (215) 800-3372';
export const PHONE_URL = `tel:+${phoneDigits}`;
export const WHATSAPP_URL = `https://wa.me/${phoneDigits}`;
export const EMAIL_ADDRESS = 'info@sjimnzconstruction.com';
export const EMAIL_URL = `mailto:${EMAIL_ADDRESS}`;
export const STREET_ADDRESS = '499 W County Line Rd';
export const BUSINESS_CITY = 'Hatboro';
export const BUSINESS_STATE = 'Pennsylvania';
export const POSTAL_CODE = '19040';
export const COMPANY_LOCATION = `${BUSINESS_CITY}, ${BUSINESS_STATE}`;
export const LOCALITY = `${COMPANY_LOCATION} ${POSTAL_CODE}, USA`;
export const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${STREET_ADDRESS}, ${BUSINESS_CITY}, PA ${POSTAL_CODE}, USA`)}`;
export const LICENSE_NUMBER = 'PA147397';
