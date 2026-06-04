const { createApp } = require('./createApp');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const app = createApp();

const server = app.listen(PORT, HOST, () => {
  const env = process.env.NODE_ENV === 'production' ? 'production' : 'development';
  console.log(`[${env}] Server listening on http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Set PORT to another value or stop the other process.`);
    process.exit(1);
  }
  throw err;
});
