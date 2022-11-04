import express from 'express';
import { handleRegisterNewUser } from '../controllers/registration.controller';
import { EMPTY_ROUTE } from '../shared/constants/url';

const registrationRouter = express.Router();

registrationRouter.get(EMPTY_ROUTE, handleRegisterNewUser);

export default registrationRouter;