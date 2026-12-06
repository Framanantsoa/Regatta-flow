import { Router } from 'express';
import portController from '../controllers/PortController.js';

const portRouter = Router();

// Register `/distance` before any `/:id` route so "distance" is not treated as an ID
portRouter.get('/distance', (req, res, next) => portController.distance(req, res, next));
portRouter.get('/', (req, res, next) => portController.index(req, res, next));

export default portRouter;
