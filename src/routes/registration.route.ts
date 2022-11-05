import express from 'express';
import { handlePerformOnboardDoctorRegistrationForm, handleRegisterNewUser } from '../controllers/registration.controller';
import { EMPTY_ROUTE } from '../shared/constants/url';

const registrationRouter = express.Router();

registrationRouter.get(EMPTY_ROUTE, handleRegisterNewUser);
registrationRouter.post(EMPTY_ROUTE, handlePerformOnboardDoctorRegistrationForm)

export default registrationRouter;