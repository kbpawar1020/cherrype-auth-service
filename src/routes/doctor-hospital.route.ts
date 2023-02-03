import express from 'express';
import { handleAddDoctorsHospital, handleDeleteHospitalByDoctorId, handleGetDoctorHospitalByDoctorId, handleSetPrimaryHospitalByDoctorId } from '../controllers/doctor-hospital.controller';
import { HOSPITAL_DELETE, EMPTY_ROUTE, ID_ROUTE, SET_PRIMARY } from '../shared/constants/url';


const doctorHospitalRouter = express.Router();

doctorHospitalRouter.get(ID_ROUTE, handleGetDoctorHospitalByDoctorId);
doctorHospitalRouter.post(EMPTY_ROUTE, handleAddDoctorsHospital);
doctorHospitalRouter.post(HOSPITAL_DELETE, handleDeleteHospitalByDoctorId);
doctorHospitalRouter.post(SET_PRIMARY, handleSetPrimaryHospitalByDoctorId);

export default doctorHospitalRouter;