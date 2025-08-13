import { ErrorCodes, HttpException } from "./httpException";
export class UnprocessableEntityError extends HttpException {
  constructor(errors: any, message = "Unprocessable entity", errorCode = ErrorCodes.UNPROCESSABLE_ENTITY) {
    super(message, errorCode, 422, errors);
    this.name = "UnprocessableEntityError";
  }
}
