'use strict';

const crypto = require('crypto');

/**
 * Code smell / weak crypto demos (not taint). Sonar flags weak algorithms.
 */
function md5Hash(plaintext) {
  // DEMO: Sonar — weak hash (MD5)
  return crypto.createHash('md5').update(plaintext).digest('hex');
}

function ecbEncrypt(plaintext, key) {
  // DEMO: Sonar — ECB mode is insecure for most use cases
  const cipher = crypto.createCipheriv(
    'aes-128-ecb',
    Buffer.from(key.padEnd(16, '0').slice(0, 16)),
    null
  );
  return Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]).toString('base64');
}

function ecbDecrypt(ciphertext, key) {
  const decipher = crypto.createDecipheriv(
    'aes-128-ecb',
    Buffer.from(key.padEnd(16, '0').slice(0, 16)),
    null
  );
  return Buffer.concat([
    decipher.update(Buffer.from(ciphertext, 'base64')),
    decipher.final(),
  ]).toString('utf8');
}

module.exports = { md5Hash, ecbEncrypt, ecbDecrypt };