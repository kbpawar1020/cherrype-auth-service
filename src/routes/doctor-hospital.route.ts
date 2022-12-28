import express from 'express';
import { handleGetDoctorHospitalByDoctorId } from '../controllers/doctor-hospital.controller';
import { ID_ROUTE } from '../shared/constants/url';


const doctorHospitalRouter = express.Router();

doctorHospitalRouter.get(ID_ROUTE, handleGetDoctorHospitalByDoctorId)

export default doctorHospitalRouter;