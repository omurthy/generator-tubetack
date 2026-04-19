/**
 * Swagger Generator Configuration
 * (sails.config['swagger-generator'])
 */

module.exports['swagger-generator'] = {

  disabled: false,
  swaggerJsonPath: './swagger/swagger.json',

  swagger: {
    openapi: '3.0.0',
    info: {
      title: '<%= projectTitle %> API',
      description: '<%= projectTitle %> REST API dokümantasyonu',
      version: '1.0.0',
    },
    servers: [
      { url: 'http://localhost:<%= apiPort %>', description: 'Geliştirme sunucusu' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },

  defaults: {
    responses: {
      '200': { description: 'Başarılı' },
      '400': { description: 'Geçersiz istek' },
      '401': { description: 'Yetkisiz' },
      '404': { description: 'Bulunamadı' },
      '500': { description: 'Sunucu hatası' },
    },
  },

};
