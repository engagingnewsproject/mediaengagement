const mix = require('laravel-mix');
const fs = require('fs');
const path = require('path');
// Each developer may have a different local development URL, 
// to fix this, a configuration file (config.json, added to .gitignore) contains 
// each developers Local App URL without affecting the shared codebase.
const configPath = path.resolve(__dirname, 'config.json');
const config = fs.existsSync(configPath) ? require(configPath) : {};

const proxyUrl = config.proxy || 'https://default-url.local';
const localDevHost = 'mediaengagement.localhost';
const localDevPort = 3000;
const proxyOrigin = String(proxyUrl).replace(/\/$/, '');

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function requestPort(req) {
  const hostHeader = String(req.headers.host || '');
  const match = hostHeader.match(/:(\d+)$/);
  return match ? match[1] : String(localDevPort);
}

function requestOrigin(req) {
  return `http://${localDevHost}:${requestPort(req)}`;
}

function redirectBareLocalhost(req, res, next) {
  const hostHeader = String(req.headers.host || '');
  const hostname = hostHeader.replace(/:\d+$/, '').replace(/^\[|\]$/g, '');
  if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1') {
    res.writeHead(302, {
      Location: requestOrigin(req) + (req.url || '/'),
    });
    res.end();
    return;
  }
  next();
}

function rewriteProxyLocation(proxyRes, req) {
  const location = proxyRes.headers.location;
  if (!location) {
    return;
  }
  const origin = requestOrigin(req);
  proxyRes.headers.location = String(location)
    .replace(new RegExp(escapeRegExp(proxyOrigin), 'g'), origin)
    .replace(/https?:\/\/(?:localhost|127\.0\.0\.1|mediaengagement\.localhost)(?::\d+)?/g, origin);
}

if (!mix.inProduction()) {
  mix.webpackConfig({
    devtool: "inline-source-map",
  });
  mix.sourceMaps();
}

mix
  .setPublicPath('dist')
  .js("assets/js/app.js", "js")
  .js("assets/js/homepage.js", "js")
  .sass("assets/scss/app.scss", "css")
  .sass("assets/scss/editor-style.scss", "css") // Editor styles (includes admin styles)
  .sass(
    "assets/scss/flickity-inline.scss",
    "css/flickity-inline.css"
  )
  .version()
  .browserSync({
    proxy: {
      target: proxyUrl,
      proxyOptions: {
        changeOrigin: false,
        xfwd: true,
      },
      proxyReq: [
        function (proxyReq, req) {
          if (req.headers.host) {
            proxyReq.setHeader('X-Forwarded-Host', req.headers.host);
          }
        },
      ],
      proxyRes: [rewriteProxyLocation],
    },
    host: localDevHost,
    port: localDevPort,
    open: 'external',
    middleware: [redirectBareLocalhost],
    rewriteRules: [
      {
        match: new RegExp(escapeRegExp(proxyOrigin), 'g'),
        fn: function (req, res, match) {
          return requestOrigin(req);
        },
      },
    ],
    files: [
      "**/*.php",
      "dist/css/**/*.css",
      "templates/**/*",
      "templates/**/*.twig",
      "templates/**/*.php",
      "assets/js/**/*.js",
      "./../../plugins/enp-quiz/**/*.php",
      "./../../plugins/enp-quiz/**/*.scss",
      "./../../plugins/enp-quiz/**/*.js",
      "!**/debug.log" // Exclude debug.log
    ],
  });

  mix.options({
    processCssUrls: false, // Disable processing of URLs in CSS
  });

mix.after(() => {
  const injectPath = require.resolve("./scripts/inject-flickity-inline-css.js");
  delete require.cache[injectPath];
  require(injectPath)();
});
