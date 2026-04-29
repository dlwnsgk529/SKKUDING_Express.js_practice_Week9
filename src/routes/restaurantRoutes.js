import express from 'express';
import {restaurantController} from '../controller/restaurantController.js';

const router = express.Router();

router.get('/', restaurantController.getRestaurantList);
router.get('/search', restaurantController.getRestaurant);
router.post('/', restaurantController.addRestaurant);
router.delete('/delete', restaurantController.deleteRestaurant);
router.patch('/patch', restaurantController.updateRestaurant);

export default router;