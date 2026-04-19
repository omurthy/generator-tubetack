'use strict';
const { YeomanTest } = require('yeoman-test');
const helpers = new YeomanTest();
const path    = require('path');
const fs      = require('fs');

async function run() {
  const ctx = helpers
    .create(path.join(__dirname, 'generators/app'))
    .withAnswers({
      projectName:    'my-app',
      projectTitle:   'My App',
      description:    'Test uygulaması',
      authorName:     'Tester',
      firebaseApiKey: 'AIzaSyTEST',
      apiPort:        '1337',
      uiPort:         '4200',
    })
    .withOptions({ skipInstall: true });

  const tmpDir = await ctx.run();

  const base = path.join(tmpDir.cwd, 'my-app');

  const checks = [
    'README.md',
    '.gitignore',
    'api/package.json',
    'api/app.js',
    'api/.gitignore',
    'api/.eslintrc',
    'api/.sailsrc',
    'api/nodemon.json',
    'api/lib/firebase.js',
    'api/config/custom.js',
    'api/config/security.js',
    'api/config/swaggergenerator.js',
    'api/config/routes.js',
    'api/api/controllers/AuthController.js',
    'api/api/controllers/SwaggerController.js',
    'ui/package.json',
    'ui/angular.json',
    'ui/tsconfig.json',
    'ui/src/index.html',
    'ui/src/app/app.ts',
    'ui/src/app/app.routes.ts',
    'ui/src/app/core/guards/auth.guard.ts',
    'ui/src/app/core/services/auth.service.ts',
    'ui/src/app/features/auth/login/login.ts',
    'ui/src/app/features/auth/login/login.html',
    'ui/src/app/features/auth/register/register.html',
    'ui/src/app/features/dashboard/dashboard.ts',
    'ui/src/app/layout/component/app.topbar.ts',
    'ui/src/app/layout/component/app.footer.ts',
    'ui/src/assets/layout/layout.scss',
  ];

  let passed = 0, failed = 0;

  for (const f of checks) {
    const full = path.join(base, f);
    if (fs.existsSync(full)) {
      console.log(`  ✅  ${f}`);
      passed++;
    } else {
      console.log(`  ❌  MISSING: ${f}`);
      failed++;
    }
  }

  // Variable substitution checks
  const readme = fs.readFileSync(path.join(base, 'README.md'), 'utf8');
  const apiPkg = JSON.parse(fs.readFileSync(path.join(base, 'api/package.json'), 'utf8'));
  const customJs = fs.readFileSync(path.join(base, 'api/config/custom.js'), 'utf8');
  const security = fs.readFileSync(path.join(base, 'api/config/security.js'), 'utf8');
  const swagger  = fs.readFileSync(path.join(base, 'api/config/swaggergenerator.js'), 'utf8');
  const appTs    = fs.readFileSync(path.join(base, 'ui/src/app/app.ts'), 'utf8');
  const indexHtml = fs.readFileSync(path.join(base, 'ui/src/index.html'), 'utf8');
  const topbar   = fs.readFileSync(path.join(base, 'ui/src/app/layout/component/app.topbar.ts'), 'utf8');
  const footer   = fs.readFileSync(path.join(base, 'ui/src/app/layout/component/app.footer.ts'), 'utf8');
  const loginHtml = fs.readFileSync(path.join(base, 'ui/src/app/features/auth/login/login.html'), 'utf8');

  const varChecks = [
    ['README.md içinde "my-app"',      readme.includes('my-app')],
    ['README.md içinde port 1337',     readme.includes('1337')],
    ['api/package.json name',          apiPkg.name === 'my-app-api'],
    ['api/package.json author',        apiPkg.author === 'Tester'],
    ['custom.js firebaseApiKey',       customJs.includes('AIzaSyTEST')],
    ['security.js port 4200',          security.includes('4200')],
    ['swagger.js başlık "My App API"', swagger.includes('My App API')],
    ['app.ts signal "my-app"',         appTs.includes("signal('my-app')")],
    ['index.html title "My App"',      indexHtml.includes('<title>My App</title>')],
    ['topbar.ts "My App"',             topbar.includes('>My App<')],
    ['footer.ts "My App"',             footer.includes('My App')],
    ['login.html "My App"',            loginHtml.includes('>My App<')],
  ];

  console.log('\n--- Değişken substitution kontrolleri ---');
  for (const [label, ok] of varChecks) {
    console.log(`  ${ok ? '✅' : '❌'}  ${label}`);
    ok ? passed++ : failed++;
  }

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}

run().catch(err => { console.error(err); process.exit(1); });
