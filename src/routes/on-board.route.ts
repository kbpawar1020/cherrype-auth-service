import express from 'express';
import {
    handleGetOnboardData, handleDoctorOnboardBasicFormSubmit,
    handleDoctorOnboardBasicFormRender, handleAdvanceFormSendEmail,
    handleDoctorOnboardAdvanceFormRender, handleDoctorOnboardAdvanceFormSubmit, handleSetPasswordRender, handleSubmitSetPassword,
} from '../controllers/on-board.controller';
import { cpUpload, ONBOARD_ADV_FORM, ONBOARD_DOCTOR_LIST, ONBOARD_FORM, SEND_EMAIL, SET_PASSWORD } from '../shared/constants/url';

const onboardDoctorRouter = express.Router();

onboardDoctorRouter.get(ONBOARD_FORM, handleDoctorOnboardBasicFormRender);
onboardDoctorRouter.post(ONBOARD_FORM, handleDoctorOnboardBasicFormSubmit);
onboardDoctorRouter.get(ONBOARD_DOCTOR_LIST, handleGetOnboardData);
onboardDoctorRouter.get(ONBOARD_ADV_FORM, handleDoctorOnboardAdvanceFormRender);
onboardDoctorRouter.post(ONBOARD_ADV_FORM, cpUpload, handleDoctorOnboardAdvanceFormSubmit);
onboardDoctorRouter.post(SEND_EMAIL, handleAdvanceFormSendEmail);
onboardDoctorRouter.get(SET_PASSWORD, handleSetPasswordRender);
onboardDoctorRouter.post(SET_PASSWORD, handleSubmitSetPassword);

export default onboardDoctorRouter;
