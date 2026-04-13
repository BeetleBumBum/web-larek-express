import { NextFunction, Request, Response } from 'express';
import { Error as MongooseError } from 'mongoose';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';
import NotFoundError from '../errors/not-found-error';

export const getAllProducts = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const products = await Product.find();
    res.status(200).send({
      items: products,
      total: products.length,
    });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      title, category, image, price, description,
    } = req.body;

    const newProduct = await Product.create({
      title,
      category,
      image,
      price,
      description,
    });
    res.status(201).send(newProduct);
    return;
  } catch (error) {
    if (error instanceof MongooseError.ValidationError) {
      next(new BadRequestError(error.message));
      return;
    }
    next(error);
  }
};

export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      next(new NotFoundError('Товар не найден'));
      return;
    }
    res.status(200).send(product);
  } catch (error) {
    next(error);
  }
};
