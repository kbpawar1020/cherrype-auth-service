import express from 'express';
import {
    handleGetOnboardData, handleDoctorOnboardBasicFormSubmit,
    handleDoctorOnboardBasicFormRender, handleAdvanceFormSendEmail, handleDoctorOnboardAdvanceFormRender, handleDoctorOnboardAdvanceFormSubmit
} from '../controllers/on-board.controller';
import { EMPTY_ROUTE, ONBOARD_ADV_FORM, ONBOARD_FORM, SEND_EMAIL } from '../shared/constants/url';

const onboardDoctorRouter = express.Router();

onboardDoctorRouter.get(ONBOARD_FORM, handleDoctorOnboardBasicFormRender);
onboardDoctorRouter.post(ONBOARD_FORM, handleDoctorOnboardBasicFormSubmit);
onboardDoctorRouter.get(EMPTY_ROUTE, handleGetOnboardData);
onboardDoctorRouter.get(ONBOARD_ADV_FORM, handleDoctorOnboardAdvanceFormRender);
onboardDoctorRouter.post(ONBOARD_ADV_FORM, handleDoctorOnboardAdvanceFormSubmit);
onboardDoctorRouter.post(SEND_EMAIL, handleAdvanceFormSendEmail)
export default onboardDoctorRouter;