/**
 * Production environment settings
 * (sails.config.*)
 */

module.exports = {

  datastores: {
    default: {
      // adapter: 'sails-mysql',
      // url: 'mysql://user:password@host:port/database',
    },
  },

  models: {
    migrate: 'safe',
  },

  blueprints: {
    shortcuts: false,
  },

  security: {
    cors: {
      allowOrigins: (process.env.FRONTEND_URL ? [process.env.FRONTEND_URL] : []),
    },
  },

  sockets: {
    onlyAllowOrigins: (process.env.FRONTEND_URL ? [process.env.FRONTEND_URL] : []),
  },

  log: {
    level: 'debug',
  },

  http: {
    cache: 365.25 * 24 * 60 * 60 * 1000, // One year
    trustProxy: true,
  },

  // Swagger'ı production'da kapat
  'swagger-generator': {
    disabled: true,
  },

  custom: {
    baseUrl: process.env.BASE_URL || 'https://<%= projectName %>.example.com',
  },

};
