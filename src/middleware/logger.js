const fs = require('fs');
const path = require('path');

const LOG_DIR = path.join(__dirname, '..', '..', 'logs');
const LOG_FILE = path.join(LOG_DIR, 'requests.log');

// logs klasörü yoksa oluştur
if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

/**
 * Logger Middleware
 * Her API isteğinin method, endpoint ve zaman damgası bilgisini
 * hem konsola hem de logs/requests.log dosyasına yazar.
 */
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const logLine = `[${timestamp}] ${req.method} ${req.originalUrl}`;

  console.log(logLine);

  fs.appendFile(LOG_FILE, logLine + '\n', (err) => {
    if (err) console.error('Log dosyasına yazılamadı:', err.message);
  });

  next();
};

module.exports = logger;
