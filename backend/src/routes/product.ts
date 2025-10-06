import { Router } from 'express'; // Импортируем Router из Express для создания изолированных маршрутов
import { celebrate, Segments } from 'celebrate'; // Импортируем celebrate (валидация) и Segments (указываем, что валидируем BODY запроса)
import { productSchema } from '../middlewares/validators'; // схема валидации тела товара (Joi)
import { getProducts, createProducts } from '../controllers/products'; // схема валидации тела заказа (Joi)

const router = Router(); // Создаём изолированный роутер для /product

// Мидлвар-валидатор: проверяем тело запроса по Joi-схеме до контроллера
// Подключение валидации
const productValidator = celebrate({
  [Segments.BODY]: productSchema,
});

router.get('/', getProducts); // Роут для получения всех товаров (GET /product)

// Роут для создания товара (POST /product)
// Сначала сработает productValidator (валидация), затем контроллер createProducts
router.post('/', productValidator, createProducts);

export default router;
