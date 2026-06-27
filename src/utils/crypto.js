import CryptoJS from 'crypto-js';

const SECRET_KEY = import.meta.env.VITE_ENCRYPTION_KEY || 'foodapp_client_secret_key_2024';

export const encryptData = (text) => {
  if (!text) return '';
  return CryptoJS.AES.encrypt(String(text), SECRET_KEY).toString();
};

export const decryptData = (cipherText) => {
  if (!cipherText) return '';
  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch {
    return '';
  }
};

export const maskPhone = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length < 4) return '****';
  return cleaned.replace(/(\d{3})\d{4}(\d+)/, '$1****$2');
};

export const maskEmail = (email) => {
  if (!email || !email.includes('@')) return '****';
  const [user, domain] = email.split('@');
  return `${user.substring(0, 2)}***@${domain}`;
};
