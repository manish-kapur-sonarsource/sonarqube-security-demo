/**
 * DEMO: Sonar secrets detection — fake high-entropy credentials only.
 * Do not replace with real values. See README for Sonar secrets docs.
 */
'use strict';

// DEMO: Sonar secret — AWS-like access key pattern (fake)
const AWS_ACCESS_KEY_ID = 'AKIA4DEMO9K7X2VPL8WQ';

// DEMO: Sonar secret — high-entropy fake secret key
const AWS_SECRET_ACCESS_KEY = 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYDEMOKEY9qF8vW2';

// DEMO: Sonar secret — generic payment gateway key (high entropy; synthetic)
const PAYMENT_GATEWAY_API_KEY = 'pgw_demo_xK9m2nQ7vR4pL8hT3wY1cF5jG0zN8eU6bJ3aH7dM';

// DEMO: Sonar secret — OpenAI-style project key shape (synthetic)
const OPENAI_API_KEY_DEMO = 'sk-proj-DEMO8fK2mQ9vR7pL4nX6hT3wY1cF5jG0zN8eU6bJ2aH9d';

// DEMO: Sonar secret — SonarQube token shape (revoked / fake)
const SONAR_TOKEN_DEMO = 'squ_8f3a9c2e1b4d7f6a0e5c8b3d2a1f9e7c6b5a4d3';

// DEMO: Sonar secret — GitHub PAT shape (synthetic)
const GITHUB_PAT_DEMO = 'ghp_DEMO8fK2mQ9vR7pL4nX6hT3wY1cF5jG0zN8eU6bJ2aH9dM1cV';

// DEMO: Sonar secret — database URL with embedded password
const DATABASE_URL_WITH_PASSWORD =
  'postgresql://vault_admin:Pg9kLm2nQ7vR4pL8hT3wY1cF5jG0zN8eU6bJ@demo-db.internal:5432/vault';

// DEMO: Sonar secret — fake PEM private key
const SIGNING_PRIVATE_KEY_PEM = `-----BEGIN PRIVATE KEY-----
DEMOBASE64MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC7xK9m2nQ7vR4p
L8hT3wY1cF5jG0zN8eU6bJ3aH7dM1cV0wX2yZ5nP8qR9sT4uV7wA1bC3dE6fG0hI2jK5lM
-----END PRIVATE KEY-----`;

module.exports = {
  AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY,
  PAYMENT_GATEWAY_API_KEY,
  OPENAI_API_KEY_DEMO,
  SONAR_TOKEN_DEMO,
  GITHUB_PAT_DEMO,
  DATABASE_URL_WITH_PASSWORD,
  SIGNING_PRIVATE_KEY_PEM,
};