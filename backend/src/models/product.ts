import mongoose from 'mongoose';

// Интерфейс описывающий структуру вложенного  объекта image
interface IProductImage {
  fileName: string;
  originalName: string;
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
    required: true,
    unique: true,
    minlength: 2,
    maxlength: 30,
  },
  image: {
    fileName: {
      type: String,
      required: true,
    },
    originalName: {
      type: String,
      required: true,
    },
  },
  category: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: false,
  },
  price: {
    type: Number,
    required: false,
    default: null,
  },
});

// Создаём модель "product" на основе схемы
export default mongoose.model<IProduct>('product', productSchema);
