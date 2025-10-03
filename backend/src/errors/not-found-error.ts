// Ошибка 404 — ресурс не найден
class NotFoundError extends Error {
  public statusCode: number;

  constructor(message: string) {
    super(message); // сохраняем текст ошибки
    this.statusCode = 404; // фиксируем статус-код 404
  }
}

export default NotFoundError;
