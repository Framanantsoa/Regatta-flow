import { Router } from 'express';
import pointController from '../controllers/PointController.js';

const pointRouter = Router();

pointRouter.get('/', (req, res, next) => pointController.index(req, res, next));

export default pointRouter;
