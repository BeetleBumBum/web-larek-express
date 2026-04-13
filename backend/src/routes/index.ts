import { Router } from 'express';
import productsRoutes from './products';
import ordersRoutes from './order';

const router = Router();

router.use(productsRoutes);
router.use(ordersRoutes);

export default router;
