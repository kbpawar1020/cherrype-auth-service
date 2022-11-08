import express from 'express';
import { handleGetOnboardData, handleDoctorOnboardBasicFormSubmit, handleDoctorOnboardBasicFormRender, handleGetOnboardDetailsById } from '../controllers/on-board.controller';
import { EMPTY_ROUTE, GET_ONBOARDING_LIST, ID_ROUTE, ONBOARD_FORM } from '../shared/constants/url';

const onboardDoctorRouter = express.Router();

onboardDoctorRouter.get(ONBOARD_FORM, handleDoctorOnboardBasicFormRender);
onboardDoctorRouter.post(ONBOARD_FORM, handleDoctorOnboardBasicFormSubmit);
onboardDoctorRouter.get(GET_ONBOARDING_LIST, handleGetOnboardData);
onboardDoctorRouter.get(ID_ROUTE, handleGetOnboardDetailsById)

export default onboardDoctorRouter;