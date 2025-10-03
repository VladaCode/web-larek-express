import { Request, Response, NextFunction } from 'express';
import { isCelebrateError } from 'celebrate';
import { Error as MongooseError } from 'mongoose';

import BadRequestError from '../errors/bad-request-error';
import ConflictError from '../errors/conflict-error';
import NotFoundError from '../errors/not-found-error';

// Централизованный обработчик ошибок.
// Всегда отвечает в формате: { message: '...' } с корректным HTTP-статусом.
const errorHandler = (
  err: unknown, // любая пойманная ошибка
  _req: Request, // запрос (не используется)
  res: Response, // ответ
  _next: NextFunction, // next (не вызываем здесь)
) => {
  // 1) Ошибки celebrate/Joi — валидация входящих данных ДО контроллера
  if (isCelebrateError(err)) {
    return res.status(400).send({ message: 'Ошибка валидации входящих данных' });
  }

  // 2) Ошибки Mongoose: ошибки схемы/валидации и некорректные ObjectId
  if (err instanceof MongooseError.ValidationError) {
    return res.status(400).send({ message: err.message });
  }
  if (err instanceof MongooseError.CastError) {
    return res.status(400).send({ message: 'Некорректный идентификатор' });
  }

  // 3) Дубликат уникального поля (код Mongo E11000) → конфликт 409
  if (err instanceof Error && err.message.includes('E11000')) {
    return res.status(409).send({ message: 'Объект с таким значением уже существует' });
  }

  // 4) Кастомные ошибки с понятными статусами
  if (err instanceof BadRequestError) {
    return res.status(400).send({ message: err.message });
  }
  if (err instanceof ConflictError) {
    return res.status(409).send({ message: err.message });
  }
  if (err instanceof NotFoundError) {
    return res.status(404).send({ message: err.message });
  }

  // 5) Любое иное — это внутренняя ошибка сервера 500
  // eslint-disable-next-line no-console
  console.error(err);
  return res.status(500).send({ message: 'На сервере произошла ошибка' });
};

export default errorHandler;
