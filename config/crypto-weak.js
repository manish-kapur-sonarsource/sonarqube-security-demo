'use strict';

const crypto = require('crypto');

const STATIC_IV = Buffer.alloc(16, 0);

/**
 * Code smell / weak crypto demos (not taint). Sonar flags weak algorithms.
 */
function md5Hash(plaintext) {
  // DEMO: Sonar — weak hash (MD5)
  return crypto.createHash('md5').update(plaintext).digest('hex');
}

function sha1Hash(plaintext) {
  // DEMO: Sonar — weak hash (SHA-1)
  return crypto.createHash('sha1').update(plaintext).digest('hex');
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

function desCbcEncrypt(plaintext, key) {
  // DEMO: Sonar / crypto posture — single DES with CBC
  const cipher = crypto.createCipheriv(
    'des-cbc',
    Buffer.from(key.padEnd(8, '0').slice(0, 8)),
    STATIC_IV.slice(0, 8)
  );
  return Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]).toString('base64');
}

function aesCbcStaticIvEncrypt(plaintext, key) {
  // DEMO: Sonar — static all-zero IV
  const cipher = crypto.createCipheriv(
    'aes-256-cbc',
    Buffer.from(key.padEnd(32, '0').slice(0, 32)),
    STATIC_IV
  );
  return Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]).toString('base64');
}

function rc4Encrypt(plaintext, key) {
  // DEMO: Sonar — RC4 is broken/deprecated
  const cipher = crypto.createCipheriv('rc4', Buffer.from(key, 'utf8'), null);
  return Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]).toString('base64');
}

module.exports = {
  md5Hash,
  sha1Hash,
  ecbEncrypt,
  ecbDecrypt,
  desCbcEncrypt,
  aesCbcStaticIvEncrypt,
  rc4Encrypt,
};