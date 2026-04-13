import { Request, Response, NextFunction } from 'express';
import { isCelebrateError } from 'celebrate';
import BadRequestError from '../errors/bad-request-error';
import ConflictError from '../errors/conflict-error';
import NotFoundError from '../errors/not-found-error';

const errorsHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (isCelebrateError(error)) {
    return res.status(400).send({
      message: 'Ошибка валидации',
    });
  }

  if (error instanceof BadRequestError) {
    return res.status(error.statusCode).send({
      message: error.message,
    });
  }

  if (error instanceof ConflictError) {
    return res.status(error.statusCode).send({
      message: error.message,
    });
  }

  if (error instanceof NotFoundError) {
    return res.status(error.statusCode).send({
      message: error.message,
    });
  }

  if (error instanceof Error && error.message.includes('E11000')) {
    return res.status(409).send({
      message: 'Товар с таким названием уже существует',
    });
  }

  return res.status(500).send({
    message: 'Ошибка на сервере',
  });
};

export default errorsHandler;
