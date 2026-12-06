import { Router } from 'express';
import stageController from '../controllers/StageController.js';

const stageRouter = Router();

stageRouter.get('/', (req, res, next) => stageController.index(req, res, next));
stageRouter.get('/:id', (req, res, next) => stageController.show(req, res, next));
stageRouter.post('/', (req, res, next) => stageController.store(req, res, next));
stageRouter.put('/:id', (req, res, next) => stageController.update(req, res, next));
stageRouter.delete('/:id', (req, res, next) => stageController.destroy(req, res, next));

export default stageRouter;
