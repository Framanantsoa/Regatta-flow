import { Router } from 'express';
import healthController from '../controllers/HealthController.js';

const healthRouter = Router();

healthRouter.get('/', (req, res, next) => healthController.check(req, res, next));

export default healthRouter;
