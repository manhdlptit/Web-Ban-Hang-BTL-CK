// Quyen-code
import { Router } from 'express';
import { authorize, protect } from '../middleware/authMiddleware';
import { applyShop, getShop, listShops, myShop, setShopStatus, updateMyShop } from '../controllers/shopController'; // Quyen-code

const router = Router();
// Quyen-code: bắt đầu
router.post('/', protect, applyShop);
router.get('/mine', protect, myShop);
router.put('/mine', protect, updateMyShop);
router.get('/', protect, authorize('admin'), listShops);
router.get('/:id', getShop);
router.patch('/:id/status', protect, authorize('admin'), setShopStatus);
// Quyen-code: kết thúc

export default router;
