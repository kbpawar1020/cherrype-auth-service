import express from 'express';
import { handleConfirmDoctor, handleGetOnboardDetailsById } from '../controllers/on-board.controller';
import { ID_ROUTE, ONBOARD_DOCTOR } from '../shared/constants/url';

const onboardDataRouter = express.Router();

onboardDataRouter.get(ID_ROUTE, handleGetOnboardDetailsById)
onboardDataRouter.post(ONBOARD_DOCTOR, handleConfirmDoctor);

export default onboardDataRouter;