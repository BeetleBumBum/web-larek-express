import { celebrate, Joi, Segments } from 'celebrate';

const createProductSchema = Joi.object({
  title: Joi.string().required().min(2).max(30),
  category: Joi.string().required(),
  image: Joi.object({
    fileName: Joi.string().required(),
    originalName: Joi.string().required(),
  }).required(),
  price: Joi.number().allow(null),
  description: Joi.string().optional(),
});

const createOrderSchema = Joi.object({
  payment: Joi.string().required().valid('card', 'online'),
  email: Joi.string().required().email(),
  phone: Joi.string().required(),
  address: Joi.string().required(),
  total: Joi.number().required(),
  items: Joi.array().required().min(1),
});

const objectIdSchema = Joi.object({
  id: Joi.string().required().hex().length(24),
});

export const createProductValidator = celebrate({
  [Segments.BODY]: createProductSchema,
});

export const createOrderValidator = celebrate({
  [Segments.BODY]: createOrderSchema,
});

export const objectIdValidator = celebrate({
  [Segments.PARAMS]: objectIdSchema,
});
