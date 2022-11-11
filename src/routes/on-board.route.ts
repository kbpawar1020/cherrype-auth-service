import express from 'express';
import {
    handleGetOnboardData, handleDoctorOnboardBasicFormSubmit,
    handleDoctorOnboardBasicFormRender, handleAdvanceFormSendEmail, handleDoctorOnboardAdvanceFormRender, handleDoctorOnboardAdvanceFormSubmit
} from '../controllers/on-board.controller';
import { onboardUploadFile } from '../controllers/uploadImage.controller';
import { onboardUploadStorage, uploadStorage } from '../services/aws.service';
import { ID_ROUTE, ONBOARD_ADV_FORM, ONBOARD_DOCTOR_LIST, ONBOARD_FORM, SEND_EMAIL } from '../shared/constants/url';


const onboardDoctorRouter = express.Router();

onboardDoctorRouter.get(ONBOARD_FORM, handleDoctorOnboardBasicFormRender);
onboardDoctorRouter.post(ONBOARD_FORM, handleDoctorOnboardBasicFormSubmit);
onboardDoctorRouter.get(ONBOARD_DOCTOR_LIST, handleGetOnboardData);
onboardDoctorRouter.get(ONBOARD_ADV_FORM, handleDoctorOnboardAdvanceFormRender);
const cpUpload = onboardUploadStorage.fields([{ name: 'accountFile', maxCount: 1 }, { name: 'ifscFile', maxCount: 1 }
    , { name: 'registrationFile', maxCount: 1 }, { name: 'panCardFile', maxCount: 1 }, { name: 'shopActFile', maxCount: 1 }])
onboardDoctorRouter.post(ONBOARD_ADV_FORM, cpUpload, handleDoctorOnboardAdvanceFormSubmit);
onboardDoctorRouter.post(SEND_EMAIL, handleAdvanceFormSendEmail);
// onboardDoctorRouter.route(ID_ROUTE).post(onboardUploadStorage.array('file'), onboardUploadFile)


export default onboardDoctorRouter;
