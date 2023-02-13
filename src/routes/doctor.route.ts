import express from 'express';
import { handleGetAllDoctors, handleGetSpecializations } from '../controllers/doctor.controller';
import { ALL, SPECIALIZATION } from '../shared/constants/url';

const doctorRouter = express.Router();

doctorRouter.get(ALL, handleGetAllDoctors);
doctorRouter.get(SPECIALIZATION, handleGetSpecializations);
export default doctorRouter;