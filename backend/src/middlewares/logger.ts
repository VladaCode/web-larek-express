import winston from 'winston'; // winston — библиотека для логирования
import expressWinston from 'express-winston'; // express-winston — обёртка для интеграции winston с Express

// Логгер всех входящих запросов
// Этот middleware записывает каждый запрос (метод, URL, статус, время и т. д.) в файл request.log
export const requestLogger = expressWinston.logger({
  transports: [
    new winston.transports.File({ filename: 'request.log' }), // файл, куда будут сохраняться логи запросов
  ],
  format: winston.format.json(), // сохраняем логи в формате JSON (удобно читать и парсить)
});

// Логгер ошибок
// Этот middleware фиксирует все ошибки, которые произошли при обработке запросов
export const errorLogger = expressWinston.errorLogger({
  transports: [
    new winston.transports.File({ filename: 'error.log' }), // файл, куда будут сохраняться логи ошибок
  ],
  format: winston.format.json(), // ошибки тоже логируются в формате JSON
});
