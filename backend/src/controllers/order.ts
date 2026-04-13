import { NextFunction, Request, Response } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';
import NotFoundError from '../errors/not-found-error';

const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      payment, email, phone, address, total, items,
    } = req.body;
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Валидация полей

    if (!payment || (payment !== 'card' && payment !== 'online')) {
      next(
        new BadRequestError(
          'payment должен содержать значения "card" или "online"',
        ),
      );
      return;
    }

    if (!email || !emailRegex.test(email)) {
      next(new BadRequestError('Некорректный email'));
      return;
    }

    if (!phone || typeof phone !== 'string') {
      next(new BadRequestError('Некорректный телефон'));
      return;
    }

    if (!address || typeof address !== 'string') {
      next(
        new BadRequestError(
          'Поле обязательно для заполнения и должно являться строкой',
        ),
      );
      return;
    }

    if (typeof total !== 'number' || total <= 0) {
      next(
        new BadRequestError(
          'Поле обязательно для заполнения и должно являться числом',
        ),
      );
      return;
    }

    if (!Array.isArray(items) || items.length === 0) {
      next(
        new BadRequestError('Поле не является массивом или оно пустое'),
      );
      return;
    }

    // Валидация товаров в БД

    let totalSum = 0;

    for (let i = 0; i < items.length; i += 1) {
      const productId = items[i];
      const product = await Product.findById(productId);

      if (!product) {
        next(new NotFoundError(`Товар не найден. ID: ${productId}`));
        return;
      }

      if (product.price === null) {
        next(
          new BadRequestError(`Товар ${product.title} не имеет цены`),
        );
        return;
      }

      totalSum += product.price;
    }

    if (totalSum !== total) {
      next(
        new BadRequestError('Сумма заказа не совпадает с суммой товаров'),
      );
      return;
    }

    // Генерация уникального заказа
    const orderId = faker.string.uuid();

    res.status(201).send({
      id: orderId,
      total,
    });
  } catch (error) {
    next(error);
  }
};

export default createOrder;
