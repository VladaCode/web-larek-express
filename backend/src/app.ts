// Базовый сервер
import express from 'express'; // Express — основной фреймворк для сервера
import cors from 'cors'; // подключаем CORS для разрешения запросов с других доменов
import mongoose from 'mongoose'; // подключаем Mongoose для работы с MongoDB
import path from 'path'; // модуль для работы с путями в файловой системе
import { errors } from 'celebrate'; // мидлвар для преобразования ошибок celebrate/Joi в обычные ошибки Express
import errorHandler from './middlewares/error-handler'; // централизованный обработчик ошибок
import productRouter from './routes/product'; // роуты для товаров
import orderRouter from './routes/order'; // роуты для заказов
import { errorLogger, requestLogger } from './middlewares/logger'; // лог

// создаём экземпляр приложения Express
const app = express();

app.use(requestLogger); // лог всех запросов

// настройка порта берём из переменных окружения или по умолчанию 3000
const { DB_ADDRESS = 'mongodb://127.0.0.1:27017/weblarek', PORT = 3000 } = process.env;

// Подключаем MongoDB
mongoose.connect(DB_ADDRESS);

// Подключаем middleware CORS, чтобы фронтенд мог обращаться к бэкенду
app.use(cors());

// Обработка JSON данных в теле запроса
app.use(express.json());

// Раздача статических файлов из папки "public"
app.use(express.static(path.join(__dirname, 'public')));

// Подключаем роуты
app.use('/product', productRouter);
app.use('/order', orderRouter);

app.use(errorLogger); // лог ошибок роутов
app.use(errors()); // преобразуем ошибки celebrate/Joi в стандартные для Express
app.use(errorHandler); // финальный централизованный обработчик всех ошибок

// Запуск сервера: начинаем слушать указанный порт
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Сервер запущен на порту ${PORT}`);
});
