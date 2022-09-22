import express from 'express';
import { handleCreateDoctor } from '../controllers/doctor.controller';
import { EMPTY_ROUTE } from '../shared/constants/url';

const doctorRouter = express.Router();

doctorRouter.post(EMPTY_ROUTE.CREATEDOCTOR, handleCreateDoctor);

export default doctorRouter;
