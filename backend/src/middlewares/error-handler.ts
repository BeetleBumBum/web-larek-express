import { Request, Response, NextFunction } from 'express';
import { isCelebrateError } from 'celebrate';

interface CustomError extends Error {
  statusCode?: number;
}

const errorsHandler = (
  error: CustomError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (isCelebrateError(error)) {
    res.status(400).send({
      message: 'Ошибка валидации',
    });
    return;
  }

  if (error.message.includes('E11000')) {
    res.status(409).send({
      message: 'Товар с таким названием уже существует',
    });
    return;
  }

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Ошибка на сервере';

  res.status(statusCode).send({ message });
};

export default errorsHandler;
