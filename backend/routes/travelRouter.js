import express from 'express'
import { createTravel, deleteTravel, getMyTravel, updateTravel } from '../controllers/travelController.js';
import protect from '../middlewares/authMiddleware.js';

const travelRouter = express.Router()

travelRouter.post('/create',protect,createTravel);
travelRouter.get('/getMyTravel',protect,getMyTravel)
travelRouter.patch('/update/:id',protect,updateTravel)
travelRouter.delete('/delete/:id',protect,deleteTravel)

export default travelRouter;