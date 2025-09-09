import CryptoJS from 'crypto-js';
import { getCurrentUser } from '../auth';

const SECRET_KEY = "mockapi_secret";

export const getSecureData = () => {
  const user = getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  const data = { 
    doorStatus: "locked", 
    lastAccessed: new Date().toISOString() 
  };

  return CryptoJS.AES.encrypt(
    JSON.stringify(data),
    SECRET_KEY
  ).toString();
};