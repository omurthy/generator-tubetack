/**
 * SwaggerController.js
 *
 * GET /swagger      → Swagger UI HTML
 * GET /swagger/json → swagger.json spec
 */

const path = require('path');
const fs   = require('fs');

const SWAGGER_UI_VERSION = '5.17.14';

module.exports = {

  // Swagger UI HTML sayfası (CDN üzerinden)
  ui: function(_req, res) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title><%= projectTitle %> API Docs</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@${SWAGGER_UI_VERSION}/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@${SWAGGER_UI_VERSION}/swagger-ui-bundle.js"></script>
  <script src="https://unpkg.com/swagger-ui-dist@${SWAGGER_UI_VERSION}/swagger-ui-standalone-preset.js"></script>
  <script>
    window.onload = function() {
      SwaggerUIBundle({
        url: '/swagger/json',
        dom_id: '#swagger-ui',
        deepLinking: true,
        presets: [SwaggerUIBundle.presets.apis, SwaggerUIStandalonePreset],
        layout: 'StandaloneLayout',
      });
    };
  </script>
</body>
</html>`;
    res.set('Content-Type', 'text/html');
    return res.send(html);
  },

  // swagger.json dosyasını serve et
  json: function(_req, res) {
    const swaggerJsonPath = path.join(__dirname, '../../swagger/swagger.json');
    if (!fs.existsSync(swaggerJsonPath)) {
      return res.status(404).json({ message: 'swagger.json henüz oluşturulmadı. Sunucuyu yeniden başlatın.' });
    }
    const spec = JSON.parse(fs.readFileSync(swaggerJsonPath, 'utf8'));
    return res.ok(spec);
  },

};
