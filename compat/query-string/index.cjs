// Expo Router 57 reads parse and stringify as named CommonJS exports.
// Remove this adapter once the router no longer depends on query-string 7.
module.exports = require('query-string-modern').default;
