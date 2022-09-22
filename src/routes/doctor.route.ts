import express from 'express';
import { handleCreateDoctor } from '../controllers/doctor.controller';
import { USER_ROUTE } from '../shared/constants/url';

const doctorRouter = express.Router();

doctorRouter.post(USER_ROUTE.CREATEDOCTOR, handleCreateDoctor);

export default doctorRouter;
