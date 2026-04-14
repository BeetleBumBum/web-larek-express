import { Router } from 'express';
import {
  getAllProducts,
  createProduct,
  getProductById,
} from '../controllers/products';
import {
  createProductValidator,
  objectIdValidator,
} from '../middlewares/validation';

const router = Router();

router.get('/products', getAllProducts);
router.get('/product', getAllProducts);
router.get('/products/:id', objectIdValidator, getProductById);
router.post('/products', createProductValidator, createProduct);

export default router;
