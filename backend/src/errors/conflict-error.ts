// Ошибка 409 — конфликт данных (например, дубликат title в БД)
class ConflictError extends Error {
  public statusCode: number;

  constructor(message: string) {
    super(message); // передаём сообщение в Error
    this.statusCode = 409; // фиксируем статус-код 409
  }
}

export default ConflictError;
