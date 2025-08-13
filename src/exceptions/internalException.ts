import { ErrorCodes, HttpException } from "./httpException";
export class InternalException extends HttpException {
  constructor(message: string, errors: any, errorCode = ErrorCodes.INTERNAL_EXCEPTION) {
    super(message, errorCode, 500, errors);
  }
}
