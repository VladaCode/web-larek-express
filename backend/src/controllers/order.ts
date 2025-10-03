/* eslint-disable max-len */
import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

// POST /order контроллер оформления и возвращает объект вида { id, total }
const createOrder = (req: Request, res: Response, next: NextFunction) => {
  const { total, items } = req.body; // достаём поля заказа из тела запроса

  return (
    Product.find({
      _id: { $in: items },
    }) // Поиск всех товаров, id которых содержатся в массиве items, переданном пользователем в заказе
      .then((products) => {
        // 1) Проверяем, что ВСЕ переданные id действительно существуют в БД
        if (products.length !== items.length) {
          return next(new BadRequestError('Некоторые товары не найдены'));
        }

        // 2) Проверяем, что каждый товар «продаётся»: price не равен null
        const notForSale = products.find((p) => p.price == null);
        if (notForSale) {
          return next(new BadRequestError('В заказе есть товар без цены'));
        }

        // 3) Пересчитываем сумму заказа по ценам из БД
        const calcTotal = products.reduce(
          (sum, p) => sum + (p.price as number),
          0,
        );

        // 4) Сверяем пересчитанную сумму с total из запроса
        if (calcTotal !== total) {
          return next(new BadRequestError('Сумма заказа не совпадает со стоимостью товаров'));
        }

        // 5)генерируем UUID и возвращаем ответ
        const id = faker.string.uuid(); // создаёт уникальный идентификатор
        return res.status(201).send({ id, total: calcTotal });
      })
      // Любые неожиданные ошибки — в централизованный обработчик ошибок
      .catch(next)
  );
};

export default createOrder;
