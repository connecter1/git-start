import CryptoJS from "crypto-js";

const SECRET_KEY = process.env.PASSWORD_SECRET || "aoaoaoaoa";

export const encryptPassword = (password) => {
  const ciphertext = CryptoJS.AES.encrypt(password, SECRET_KEY).toString();
  return ciphertext;
};

export const decryptPassword = (ciphertext) => {
  const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
  const originalPassword = bytes.toString(CryptoJS.enc.Utf8);
  return originalPassword;
};
export const comparePassword = (inputPassword, storedCiphertext) => {
  const decryptedPassword = decryptPassword(storedCiphertext);
  return inputPassword === decryptedPassword;
};