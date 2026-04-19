/**
 * Security Settings
 * (sails.config.security)
 */

module.exports.security = {

  cors: {
    allRoutes: true,
    allowOrigins: ['http://localhost:<%= uiPort %>'],  // Angular dev server
    allowCredentials: false,
    allowRequestHeaders: 'content-type, authorization',
  },

  // csrf: false

};
