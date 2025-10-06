import { Router } from 'express'; // Импортируем Router из Express для создания изолированных маршрутов
import { celebrate, Segments } from 'celebrate'; // Импортируем celebrate (валидация) и Segments (указываем, что валидируем BODY запроса)
import { orderSchema } from '../middlewares/validators'; // схема валидации тела заказа (Joi)
import createOrder from '../controllers/order'; // контроллер, который оформляет заказ

const router = Router(); // Создаём изолированный роутер для /order

// Мидлвар-валидатор: проверяем тело запроса по Joi-схеме до контроллера
// Подключение валидации
const orderValidator = celebrate({
  [Segments.BODY]: orderSchema,
});

// Роут: POST /order
// 1) сначала проходит валидация (если не ок — 400 и до контроллера не дойдём)
// 2) затем вызывается контроллер createOrder
router.post('/', orderValidator, createOrder);

export default router;
