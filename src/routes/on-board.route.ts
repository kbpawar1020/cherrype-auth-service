import express from 'express';
import { handleGetOnboardData, handleDoctorOnboardBasicFormSubmit, handleDoctorOnboardBasicFormRender, handleAdvanceFormSendEmail } from '../controllers/on-board.controller';
import { GET_ONBOARDING_LIST, ONBOARD_FORM, SEND_EMAIL } from '../shared/constants/url';

const onboardDoctorRouter = express.Router();

onboardDoctorRouter.get(ONBOARD_FORM, handleDoctorOnboardBasicFormRender);
onboardDoctorRouter.post(ONBOARD_FORM, handleDoctorOnboardBasicFormSubmit);
onboardDoctorRouter.get(GET_ONBOARDING_LIST, handleGetOnboardData);
onboardDoctorRouter.post(SEND_EMAIL, handleAdvanceFormSendEmail)
export default onboardDoctorRouter;