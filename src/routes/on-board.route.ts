import express from 'express';
import { handleGetOnboardData, handlePerformOnboardDoctorRegistrationForm, handleRegisterNewUser } from '../controllers/on-board.controller';
import { GET_ONBOARDING_LIST, ONBOARD_FORM } from '../shared/constants/url';

const onboardDoctorRouter = express.Router();

onboardDoctorRouter.get(ONBOARD_FORM, handleRegisterNewUser);
onboardDoctorRouter.post(ONBOARD_FORM, handlePerformOnboardDoctorRegistrationForm);
onboardDoctorRouter.get(GET_ONBOARDING_LIST, handleGetOnboardData);

export default onboardDoctorRouter;