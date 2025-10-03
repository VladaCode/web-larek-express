// Ошибка 400 — некорректные данные (Bad Request)
class BadRequestError extends Error {
  public statusCode: number; // код статуса HTTP

  constructor(message: string) {
    super(message); // вызываем конструктор Error и сохраняем текст ошибки
    this.statusCode = 400; // фиксируем статус-код 400
  }
}

export default BadRequestError;
