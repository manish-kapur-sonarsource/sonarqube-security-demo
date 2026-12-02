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

module.exports = {
  AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY,
  PAYMENT_GATEWAY_API_KEY,
  OPENAI_API_KEY_DEMO,
  SONAR_TOKEN_DEMO,
};