import express from 'express';
import { handlePerformOnboardDoctorRegistrationForm, handleRegisterNewUser } from '../controllers/on-board.controller';
import { EMPTY_ROUTE } from '../shared/constants/url';

const onBoardDoctorRouter = express.Router();

onBoardDoctorRouter.get(EMPTY_ROUTE, handleRegisterNewUser);
onBoardDoctorRouter.post(EMPTY_ROUTE, handlePerformOnboardDoctorRegistrationForm)

export default onBoardDoctorRouter;