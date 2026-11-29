/** Error carrying an HTTP status. Thrown by any layer; turned into a response by the error middleware. */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }

  static badRequest(message: string) {
    return new HttpError(400, message);
  }

  static notFound(message: string) {
    return new HttpError(404, message);
  }
}
