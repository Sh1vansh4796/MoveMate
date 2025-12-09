
import express from 'express';
const luggageRouter=express.Router();

import upload from '../middlewares/uploadMiddleware.js';
import protect from '../middlewares/authMiddleware.js';
import {createLuggage, getLuggage, getMyLuggage, updateLuggage} from '../controllers/luggageController.js'
import { deleteLuggage } from '../controllers/luggageController.js';

luggageRouter.post('/create',protect,createLuggage)
luggageRouter.patch('/update/:id',protect,updateLuggage)
luggageRouter.get('/allLuggage',getLuggage);
luggageRouter.delete('/delete/:id',protect,deleteLuggage)
luggageRouter.get('/get',protect,getMyLuggage)
export default luggageRouter;
