import express from 'express';
import { handleGetOnboardDetailsById } from '../controllers/on-board.controller';
import { ID_ROUTE } from '../shared/constants/url';

const onboardDataRouter = express.Router();

onboardDataRouter.get(ID_ROUTE, handleGetOnboardDetailsById)

export default onboardDataRouter;