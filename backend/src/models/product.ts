import mongoose from 'mongoose';

// Интерфейс описывающий структуру вложенного  объекта image
interface IProductImage {
  fileName: string; // Путь к файлу
  originalName: string; // Имя файла
}

// Интерфейс описывающий товар в базе
interface IProduct {
  title: string;
  image: IProductImage;
  category: string;
  description?: string;
  price?: number | null;
}

// Описание схемы товара
const productSchema = new mongoose.Schema<IProduct>({
  title: {
    type: String,
    required: [true, 'Поле "title" должно быть заполнено'],
    unique: true,
    minlength: [2, 'Минимальная длина поля "title" - 2'],
    maxlength: [30, 'Максимальная длина поля "title" - 30'],
  },
  image: {
    fileName: {
      type: String,
      required: [true, 'Поле ""image.fileName" заполнено'],
    },
    originalName: {
      type: String,
      required: [true, 'Поле ""image.originalName" заполнено'],
    },
  },
  category: {
    type: String,
    required: [true, 'Поле "category" должно быть заполнено'],
  },
  description: {
    type: String,
    required: false,
  },
  price: {
    type: Number,
    required: false,
    default: null, // по умолчанию null (товар может «не продаваться»)
  },
});

// Создаём модель "product" на основе схемы
export default mongoose.model<IProduct>('product', productSchema);
