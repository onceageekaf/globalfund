const path = require('path');
const fs = require('fs');
const express = require('express');
const compression = require('compression');
const helmet = require('helmet');

const isProd = process.env.NODE_ENV === 'production';
const distPath = path.join(__dirname, '..', 'dist');

function assertProductionBuild() {
  const indexPath = path.join(distPath, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error(
      'Production build missing. Run "npm run build" before starting the server.'
    );
  }
}

function createProductionApp() {
  assertProductionBuild();

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com'],
          imgSrc: ["'self'", 'data:', 'https:'],
          connectSrc: ["'self'"],
          frameSrc: ["'self'", 'https://www.cephla.com'],
          objectSrc: ["'none'"],
        },
      },
      crossOriginEmbedderPolicy: false,
    })
  );

  app.use(compression());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', env: 'production' });
  });

  app.use(
    express.static(distPath, {
      index: false,
      setHeaders(res, filePath) {
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache');
          return;
        }
        if (/\.[a-f0-9]{8,}\.(js|css)$/i.test(filePath)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
      },
    })
  );

  app.get('*', (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(path.join(distPath, 'index.html'));
  });

  return app;
}

function createDevelopmentApp() {
  const webpack = require('webpack');
  const webpackDevMiddleware = require('webpack-dev-middleware');
  const webpackHotMiddleware = require('webpack-hot-middleware');
  const webpackConfig = require('../webpack.config');

  const app = express();
  app.disable('x-powered-by');

  const compiler = webpack({
    ...webpackConfig,
    entry: ['webpack-hot-middleware/client?reload=true', ...webpackConfig.entry],
    plugins: [...(webpackConfig.plugins || []), new webpack.HotModuleReplacementPlugin()],
  });

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', env: 'development' });
  });

  app.use(
    webpackDevMiddleware(compiler, {
      publicPath: webpackConfig.output.publicPath,
      stats: 'errors-warnings',
    })
  );
  app.use(webpackHotMiddleware(compiler));

  app.get('*', (_req, res, next) => {
    const filename = path.join(compiler.outputPath, 'index.html');
    compiler.outputFileSystem.readFile(filename, (err, result) => {
      if (err) return next(err);
      res.set('content-type', 'text/html');
      res.send(result);
      res.end();
    });
  });

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).send('Development server error. Check the terminal for details.');
  });

  return app;
}

function createApp() {
  return isProd ? createProductionApp() : createDevelopmentApp();
}

module.exports = { createApp, distPath };
