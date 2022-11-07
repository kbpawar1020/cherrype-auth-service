import express from 'express';
import { handleGetOnboardData, handlePerformOnboardDoctorRegistrationForm, handleRegisterNewUser } from '../controllers/on-board.controller';
import { EMPTY_ROUTE, GET_ONBOARDING_LIST, ONBOARD_FORM } from '../shared/constants/url';

const onBoardDoctorRouter = express.Router();

onBoardDoctorRouter.get(ONBOARD_FORM, handleRegisterNewUser);
onBoardDoctorRouter.post(ONBOARD_FORM, handlePerformOnboardDoctorRegistrationForm);
onBoardDoctorRouter.get(GET_ONBOARDING_LIST, handleGetOnboardData);

export default onBoardDoctorRouter;