import express from 'express';
import { handleCreateDoctorHospitals, handleGetDoctorHospitalByDoctorId } from '../controllers/doctor-hospital.controller';
import { EMPTY_ROUTE, ID_ROUTE } from '../shared/constants/url';


const doctorHospitalRouter = express.Router();

doctorHospitalRouter.get(ID_ROUTE, handleGetDoctorHospitalByDoctorId)
doctorHospitalRouter.post(EMPTY_ROUTE, handleCreateDoctorHospitals)

export default doctorHospitalRouter;