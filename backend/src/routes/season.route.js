import { Router } from 'express';
import seasonController from '../controllers/SeasonController.js'

const seasonRouter = Router();

seasonRouter.get('/', (req, res, next) => seasonController.index(req, res, next));
seasonRouter.get('/:id', (req, res, next) => seasonController.findById(req, res, next));

export default seasonRouter;
