import CryptoJS from 'crypto-js';

// eSewa signature generation utility
export const generateEsewaSignature = (totalAmount, transactionUuid, productCode) => {
  const secretKey = '8gBm/:&EnhH.1/q'; // UAT secret key
  
  // Format: total_amount={totalAmount},transaction_uuid={transactionUuid},product_code={productCode}
  const message = `total_amount=${totalAmount},transaction_uuid=${transactionUuid},product_code=${productCode}`;
  
  console.log('Message to sign:', message); // Debugging
  console.log('Secret key:', secretKey);
  
  // HMAC-SHA256 signature generation using crypto-js
  const signature = CryptoJS.HmacSHA256(message, secretKey);
  const signatureBase64 = CryptoJS.enc.Base64.stringify(signature);
  
  console.log('Generated signature:', signatureBase64); // Debugging
  
  return signatureBase64;
};

// Transaction UUID generate गर्ने
export const generateTransactionUuid = () => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 10);
  const uuid = `TXN-${timestamp}-${random}`;
  console.log('Generated UUID:', uuid); // Debugging
  return uuid;
};

// Verify signature (optional, for debugging)
export const verifyEsewaSignature = (signature, totalAmount, transactionUuid, productCode) => {
  const expectedSignature = generateEsewaSignature(totalAmount, transactionUuid, productCode);
  return signature === expectedSignature;
};