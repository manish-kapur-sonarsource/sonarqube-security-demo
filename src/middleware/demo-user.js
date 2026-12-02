'use strict';

/**
 * Minimal demo identity from header (no real auth). Used for vault multi-user demos.
 */
function attachDemoUser(req, _res, next) {
  const header = req.get('X-Demo-User') || req.query.asUser;
  req.demoUser = typeof header === 'string' && header.trim() ? header.trim() : 'user-100';
  next();
}

module.exports = { attachDemoUser };