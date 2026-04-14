import {
  Router, Request, Response, NextFunction,
} from 'express';
import productsRoutes from './products';
import ordersRoutes from './order';
import NotFoundError from '../errors/not-found-error';

const router = Router();

router.use(productsRoutes);
router.use(ordersRoutes);

router.get('/', (_req: Request, res: Response) => {
  res.send('Server is running');
});

router.use('*', (_req: Request, _res: Response, next: NextFunction) => {
  next(new NotFoundError('Маршрут не найден'));
});

export default router;
