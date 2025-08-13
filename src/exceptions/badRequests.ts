import { ErrorCodes, HttpException } from "./httpException";
export class BadRequestsException extends HttpException {
  constructor(message: string, errorCode: ErrorCodes, errors?: any) {
    super(message, errorCode, 400, errors);
  }
}
