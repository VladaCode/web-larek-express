import { Joi } from 'celebrate';

// Схема валидации заказа (POST /order)
const orderSchema = Joi.object({
  payment: Joi.string().valid('card', 'online').required(), // метод оплаты: строго card или online, обязательное поле
  email: Joi.string().email().required(), // email должен быть валидным, обязательное поле
  phone: Joi.string().required(), // телефон — строка, обязательное поле
  address: Joi.string().required(), // адрес — строка, обязательное поле
  total: Joi.number().required(), // итоговая сумма заказа — число, обязательное поле
  items: Joi.array().items(Joi.string()).min(1).required(),
  // items — массив строк (id товаров), минимум 1 элемент, обязательное поле
});

// Схема валидации товара (POST /product)
const productSchema = Joi.object({
  // название товара: строка, от 2 до 30 символов, обязательное
  title: Joi.string().min(2).max(30).required(),
  image: Joi.object({
    fileName: Joi.string().required(), // имя файла (путь к картинке) — обязательное
    originalName: Joi.string().required(), // оригинальное имя картинки — обязательное
  }).required(),
  category: Joi.string().required(), // категория товара: строка, обязательное
  description: Joi.string().allow('').optional(), // описание: строка, можно пустую строку, поле необязательное
  price: Joi.number().allow(null).optional(), // цена: число или null, поле необязательное
});

export default { orderSchema, productSchema };
