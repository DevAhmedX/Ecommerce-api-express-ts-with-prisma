export class HttpException extends Error {
  errorCode: ErrorCodes;
  statusCode: number;
  errors?: any;

  constructor(message: string, errorCode: ErrorCodes, statusCode: number, errors?: any) {
    super(message);
    this.errorCode = errorCode;
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export enum ErrorCodes {
  USER_NOT_FOUND = 1001,
  USER_ALREADY_EXISTS = 1002,
  INCORRECT_PASSWORD = 1003,
  JWT_SECRET_MISSING = 1004,
  UNPROCESSABLE_ENTITY = 1005,

  UNAUTHORIZED = 2001,
  JWT_SECRET_INVALID = 2002,
  PRODUCT_NOT_FOUND = 2005,

  INTERNAL_EXCEPTION = 3001,
  ADDRESS_NOT_FOUND = 3002,
  ADDRESS_DOES_NOT_BELONG = 3003,
  ORDER_NOT_FOUND
}
