import { Router } from 'express';
import createOrder from '../controllers/order';
import { createOrderValidator } from '../middlewares/validation';

const router = Router();

router.post('/order', createOrderValidator, createOrder);

export default router;
