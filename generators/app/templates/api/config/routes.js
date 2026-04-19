/**
 * Route Mappings
 * (sails.config.routes)
 *
 * Your routes tell Sails what to do each time it receives a request.
 *
 * For more information on configuring custom routes, check out:
 * https://sailsjs.com/anatomy/config/routes-js
 */

module.exports.routes = {

  'POST /api/auth/login': {
    action: 'auth/login',
    swagger: {
      summary: 'Kullanıcı girişi',
      tags: ['Auth'],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['email', 'password'],
              properties: {
                email:    { type: 'string',  example: 'user@example.com' },
                password: { type: 'string',  example: '123456' },
              },
            },
          },
        },
      },
      responses: {
        200: { description: 'Giriş başarılı — token döner' },
        401: { description: 'Geçersiz email veya şifre' },
      },
    },
  },

  'POST /api/auth/register': {
    action: 'auth/register',
    swagger: {
      summary: 'Yeni kullanıcı kaydı',
      tags: ['Auth'],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['email', 'password'],
              properties: {
                email:    { type: 'string', example: 'user@example.com' },
                password: { type: 'string', example: '123456' },
                name:     { type: 'string', example: 'Ali Veli' },
              },
            },
          },
        },
      },
      responses: {
        200: { description: 'Kayıt başarılı — token döner' },
        409: { description: 'Bu email zaten kayıtlı' },
      },
    },
  },

  'GET /api/auth/me': {
    action: 'auth/me',
    swagger: {
      summary: 'Giriş yapmış kullanıcı bilgisi',
      tags: ['Auth'],
      security: [{ bearerAuth: [] }],
      responses: {
        200: { description: 'Kullanıcı bilgisi döner' },
        401: { description: 'Token geçersiz veya eksik' },
      },
    },
  },

  // Swagger UI — sadece development'ta açık
  ...(process.env.NODE_ENV !== 'production' ? {
    'GET /swagger':      'swagger/ui',
    'GET /swagger/json': 'swagger/json',
  } : {}),

};
