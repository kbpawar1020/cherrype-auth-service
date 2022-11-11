import express from 'express';
import {
    handleGetOnboardData, handleDoctorOnboardBasicFormSubmit,
    handleDoctorOnboardBasicFormRender, handleAdvanceFormSendEmail, handleDoctorOnboardAdvanceFormRender, handleDoctorOnboardAdvanceFormSubmit
} from '../controllers/on-board.controller';
import { onboardUploadStorage } from '../services/aws.service';
import { cpUpload, ONBOARD_ADV_FORM, ONBOARD_DOCTOR_LIST, ONBOARD_FORM, SEND_EMAIL } from '../shared/constants/url';

const onboardDoctorRouter = express.Router();

onboardDoctorRouter.get(ONBOARD_FORM, handleDoctorOnboardBasicFormRender);
onboardDoctorRouter.post(ONBOARD_FORM, handleDoctorOnboardBasicFormSubmit);
onboardDoctorRouter.get(ONBOARD_DOCTOR_LIST, handleGetOnboardData);
onboardDoctorRouter.get(ONBOARD_ADV_FORM, handleDoctorOnboardAdvanceFormRender);
onboardDoctorRouter.post(ONBOARD_ADV_FORM, cpUpload, handleDoctorOnboardAdvanceFormSubmit);
onboardDoctorRouter.post(SEND_EMAIL, handleAdvanceFormSendEmail);

export default onboardDoctorRouter;
