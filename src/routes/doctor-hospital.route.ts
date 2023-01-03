import express from 'express';
import { handleAddDoctorsHospital, handleDeleteHospitalByDoctorId, handleGetDoctorHospitalByDoctorId } from '../controllers/doctor-hospital.controller';
import { DELETE, EMPTY_ROUTE, ID_ROUTE } from '../shared/constants/url';


const doctorHospitalRouter = express.Router();

doctorHospitalRouter.get(ID_ROUTE, handleGetDoctorHospitalByDoctorId);
doctorHospitalRouter.post(EMPTY_ROUTE, handleAddDoctorsHospital);
doctorHospitalRouter.delete(EMPTY_ROUTE, handleDeleteHospitalByDoctorId);

export default doctorHospitalRouter;