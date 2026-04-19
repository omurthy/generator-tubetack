'use strict';

const Generator = require('yeoman-generator');
const path = require('path');

module.exports = class extends Generator {
  // ------------------------------------------------------------------ prompts
  async prompting() {
    this.log('\n🚀  Tubetack Full-Stack Uygulama Oluşturucu\n');

    this.answers = await this.prompt([
      {
        type: 'input',
        name: 'projectName',
        message: 'Proje adı (kebab-case, klasör adı olarak kullanılır):',
        default: this.appname.replace(/\s+/g, '-').toLowerCase(),
        validate: (v) =>
          /^[a-z0-9-]+$/.test(v) || 'Yalnızca küçük harf, rakam ve tire (-) kullanın',
      },
      {
        type: 'input',
        name: 'projectTitle',
        message: 'Proje başlığı (UI ve API dokümantasyonunda gösterilir):',
        default: (a) =>
          a.projectName
            .split('-')
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' '),
      },
      {
        type: 'input',
        name: 'description',
        message: 'Kısa açıklama:',
        default: 'Sails.js + Angular + Firebase full-stack uygulaması',
      },
      {
        type: 'input',
        name: 'authorName',
        message: 'Yazar / takım adı:',
        default: '',
      },
      {
        type: 'input',
        name: 'firebaseApiKey',
        message: 'Firebase Web API Key (boş bırakabilirsiniz, sonradan eklenebilir):',
        default: '',
      },
      {
        type: 'input',
        name: 'apiPort',
        message: 'Backend API portu:',
        default: '1337',
      },
      {
        type: 'input',
        name: 'uiPort',
        message: 'Frontend UI portu:',
        default: '4200',
      },
    ]);
  }

  // ------------------------------------------------------------------ writing
  writing() {
    const { projectName, projectTitle, description, authorName, firebaseApiKey, apiPort, uiPort } =
      this.answers;

    const vars = { projectName, projectTitle, description, authorName, firebaseApiKey, apiPort, uiPort };

    const dest = (rel) => this.destinationPath(path.join(projectName, rel));
    const tpl  = (rel) => this.templatePath(rel);

    // helper: copy with EJS substitution
    const ct = (src, dst) => this.fs.copyTpl(tpl(src), dest(dst || src), vars);
    // helper: copy as-is
    const cp = (src, dst) => this.fs.copy(tpl(src), dest(dst || src));

    // ── Root ─────────────────────────────────────────────────────────────────
    ct('README.md');
    cp('_root_gitignore', '.gitignore');

    // ── API ──────────────────────────────────────────────────────────────────
    ct('api/_package.json',               'api/package.json');
    ct('api/config/custom.js',            'api/config/custom.js');
    ct('api/config/security.js',          'api/config/security.js');
    ct('api/config/swaggergenerator.js',  'api/config/swaggergenerator.js');
    ct('api/api/controllers/SwaggerController.js', 'api/api/controllers/SwaggerController.js');
    ct('api/config/env/production.js',    'api/config/env/production.js');

    const apiStatic = [
      ['api/app.js'],
      ['api/_sailsrc',         'api/.sailsrc'],
      ['api/_gitignore',       'api/.gitignore'],
      ['api/_eslintrc',        'api/.eslintrc'],
      ['api/_eslintignore',    'api/.eslintignore'],
      ['api/_npmrc',           'api/.npmrc'],
      ['api/_editorconfig',    'api/.editorconfig'],
      ['api/nodemon.json'],
      ['api/api/controllers/AuthController.js'],
      ['api/api/helpers/.gitkeep'],
      ['api/api/models/.gitkeep'],
      ['api/api/policies/.gitkeep'],
      ['api/swagger/.gitkeep'],
      ['api/lib/firebase.js'],
      ['api/config/blueprints.js'],
      ['api/config/bootstrap.js'],
      ['api/config/datastores.js'],
      ['api/config/globals.js'],
      ['api/config/http.js'],
      ['api/config/i18n.js'],
      ['api/config/local.js'],
      ['api/config/log.js'],
      ['api/config/models.js'],
      ['api/config/policies.js'],
      ['api/config/routes.js'],
      ['api/config/session.js'],
      ['api/config/sockets.js'],
      ['api/config/views.js'],
    ];
    apiStatic.forEach(([src, dst]) => cp(src, dst || src));

    // ── UI ───────────────────────────────────────────────────────────────────
    ct('ui/_package.json',                     'ui/package.json');
    ct('ui/_angular.json',                     'ui/angular.json');
    ct('ui/src/index.html',                    'ui/src/index.html');
    ct('ui/src/app/app.ts',                    'ui/src/app/app.ts');
    ct('ui/src/app/app.spec.ts',               'ui/src/app/app.spec.ts');
    ct('ui/src/app/layout/component/app.topbar.ts',  'ui/src/app/layout/component/app.topbar.ts');
    ct('ui/src/app/layout/component/app.footer.ts',  'ui/src/app/layout/component/app.footer.ts');
    ct('ui/src/app/features/auth/login/login.html',     'ui/src/app/features/auth/login/login.html');
    ct('ui/src/app/features/auth/register/register.html', 'ui/src/app/features/auth/register/register.html');
    ct('ui/src/environments/environment.ts',           'ui/src/environments/environment.ts');

    const uiStatic = [
      ['ui/_gitignore',    'ui/.gitignore'],
      ['ui/_editorconfig', 'ui/.editorconfig'],
      ['ui/_prettierrc',   'ui/.prettierrc'],
      ['ui/tsconfig.json'],
      ['ui/tsconfig.app.json'],
      ['ui/tsconfig.spec.json'],
      ['ui/src/main.ts'],
      ['ui/src/styles.scss'],
      ['ui/src/assets/tailwind.css'],
      ['ui/src/assets/styles.scss'],
      ['ui/src/assets/layout/layout.scss'],
      ['ui/src/assets/layout/_core.scss'],
      ['ui/src/assets/layout/_footer.scss'],
      ['ui/src/assets/layout/_main.scss'],
      ['ui/src/assets/layout/_menu.scss'],
      ['ui/src/assets/layout/_mixins.scss'],
      ['ui/src/assets/layout/_preloading.scss'],
      ['ui/src/assets/layout/_responsive.scss'],
      ['ui/src/assets/layout/_topbar.scss'],
      ['ui/src/assets/layout/_typography.scss'],
      ['ui/src/assets/layout/_utils.scss'],
      ['ui/src/assets/layout/variables/_common.scss'],
      ['ui/src/assets/layout/variables/_dark.scss'],
      ['ui/src/assets/layout/variables/_light.scss'],
      // environment.ts is handled by ct() above
      ['ui/src/environments/environment.prod.ts'],
      ['ui/src/app/app.config.ts'],
      ['ui/src/app/app.html'],
      ['ui/src/app/app.routes.ts'],
      ['ui/src/app/app.scss'],
      ['ui/src/app/core/guards/auth.guard.ts'],
      ['ui/src/app/core/services/auth.service.ts'],
      ['ui/src/app/features/auth/login/login.ts'],
      ['ui/src/app/features/auth/login/login.scss'],
      ['ui/src/app/features/auth/register/register.ts'],
      ['ui/src/app/features/auth/register/register.scss'],
      ['ui/src/app/features/dashboard/dashboard.ts'],
      ['ui/src/app/layout/component/app.layout.ts'],
      ['ui/src/app/layout/component/app.menu.ts'],
      ['ui/src/app/layout/component/app.menuitem.ts'],
      ['ui/src/app/layout/component/app.sidebar.ts'],
      ['ui/src/app/layout/service/layout.service.ts'],
    ];
    uiStatic.forEach(([src, dst]) => cp(src, dst || src));
  }

  // ------------------------------------------------------------------ install
  install() {
    if (this.options.skipInstall) return;

    const { projectName } = this.answers;
    this.log('\n📦  Bağımlılıklar yükleniyor...\n');

    // api
    this.spawnCommandSync('npm', ['install'], {
      cwd: this.destinationPath(path.join(projectName, 'api')),
    });

    // ui
    this.spawnCommandSync('npm', ['install'], {
      cwd: this.destinationPath(path.join(projectName, 'ui')),
    });
  }

  // ------------------------------------------------------------------ end
  end() {
    const { projectName, apiPort, uiPort } = this.answers;
    this.log(`
✅  "${projectName}" oluşturuldu!

Sonraki adımlar:
  1. Firebase servis hesabı JSON'unu indirip şuraya koy:
       ${projectName}/api/firebase-service-account.json

  2. Backend başlat:
       cd ${projectName}/api && npm run dev
       → http://localhost:${apiPort}
       → http://localhost:${apiPort}/swagger

  3. Frontend başlat (ayrı terminal):
       cd ${projectName}/ui && npm start
       → http://localhost:${uiPort}
`);
  }
};
