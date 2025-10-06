/* eslint-disable max-len */
import { Request, Response, NextFunction } from 'express';
import { Error as MongooseError } from 'mongoose';
import Product from '../models/product';

import BadRequestError from '../errors/bad-request-error';

// GET /product контроллер для получения всех товаров
export const getProducts = (
  _req: Request, // Объект запроса
  res: Response, // Объект ответа
  next: NextFunction, // функция для передачи ошибки в error-handler
) => {
  Product.find({}) // поиск всех документов в коллекции products
    .then((products) => res.send({ items: products, total: products.length })) // если успех отправка JSON
    .catch(next); // передча в общий обработчик ошибок
};

// POST /product контроллер для создания нового товара
export const createProducts = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const {
    title, image, category, description, price,
  } = req.body; // достаём поля товара из тела запроса

  // создание новый документов в MongoDB
  Product.create({
    title, image, category, description, price,
  })
    .then((product) => {
      res.status(201).send(product); // если успех — возвращаем созданный товар
    })
    .catch((err) => {
      if (err instanceof MongooseError.ValidationError) {
        return next(new BadRequestError('Ошибка при создании товара')); // если нет возвращаем ошибку
      }
      return next(err); // Любые неожиданные ошибки - в централизованный обработчик ошибок
    });
};
