import express from 'express';
import { handleAddDoctorsHospital, handleDeleteHospitalByDoctorId, handleGetDoctorHospitalByDoctorId, handleSetPrimaryHospitalByDoctorId } from '../controllers/doctor-hospital.controller';
import { DELETE, EMPTY_ROUTE, ID_ROUTE, SET_HOSPITAL_PRIMARY } from '../shared/constants/url';


const doctorHospitalRouter = express.Router();

doctorHospitalRouter.get(ID_ROUTE, handleGetDoctorHospitalByDoctorId);
doctorHospitalRouter.post(EMPTY_ROUTE, handleAddDoctorsHospital);
doctorHospitalRouter.post(DELETE, handleDeleteHospitalByDoctorId);
doctorHospitalRouter.post(SET_HOSPITAL_PRIMARY, handleSetPrimaryHospitalByDoctorId);

export default doctorHospitalRouter;