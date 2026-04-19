/**
 * HTTP Server Settings
 * (sails.config.http)
 *
 * Configuration for the underlying HTTP server in Sails.
 * (for additional recommended settings, see `config/env/production.js`)
 *
 * For more information on configuration, check out:
 * https://sailsjs.com/config/http
 */

module.exports.http = {

  /****************************************************************************
  *                                                                           *
  * Sails/Express middleware to run for every HTTP request.                   *
  * (Only applies to HTTP requests -- not virtual WebSocket requests.)        *
  *                                                                           *
  * https://sailsjs.com/documentation/concepts/middleware                     *
  *                                                                           *
  ****************************************************************************/

  middleware: {

    order: [
      'cookieParser',
      'session',
      'bodyParser',
      'compress',
      'poweredBy',
      'rateLimiter',
      'router',
      'www',
      'favicon',
    ],

    // x-powered-by header'ını kaldır
    poweredBy: (function() {
      return function(_req, _res, next) { next(); };
    })(),

    // Brute force koruması: auth endpoint'lerine dakikada max 20 istek
    rateLimiter: (function() {
      const hits = new Map();
      const WINDOW_MS = 60 * 1000; // 1 dakika
      const MAX_HITS  = 20;

      return function rateLimiter(req, res, next) {
        if (!req.path.startsWith('/api/auth')) return next();

        const key = req.ip + ':' + req.path;
        const now = Date.now();
        const entry = hits.get(key) || { count: 0, resetAt: now + WINDOW_MS };

        if (now > entry.resetAt) {
          entry.count = 0;
          entry.resetAt = now + WINDOW_MS;
        }

        entry.count++;
        hits.set(key, entry);

        res.set('X-RateLimit-Limit', MAX_HITS);
        res.set('X-RateLimit-Remaining', Math.max(0, MAX_HITS - entry.count));

        if (entry.count > MAX_HITS) {
          return res.status(429).json({ message: 'Çok fazla istek. Lütfen bir dakika bekleyin.' });
        }

        next();
      };
    })(),

  },

};
