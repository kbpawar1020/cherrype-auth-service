import express from 'express';
import { handleGetOnboardDetailsById } from '../controllers/on-board.controller';
import { ID_ROUTE } from '../shared/constants/url';

const onboardAuthRouter = express.Router();

onboardAuthRouter.get(ID_ROUTE, handleGetOnboardDetailsById)

export default onboardAuthRouter;