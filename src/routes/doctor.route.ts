import express from 'express';
import { handleGetAllDoctors } from '../controllers/doctor.controller';
import { ALL } from '../shared/constants/url';

const doctorRouter = express.Router();

doctorRouter.get(ALL, handleGetAllDoctors);
export default doctorRouter;