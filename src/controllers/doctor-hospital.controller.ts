import { NextFunction, Request, Response } from 'express';
// import { getHospitalList } from '../services/booking-service.service';
import { addDoctorsHospital, getDoctorHospitalByDoctorId } from '../services/doctor-hospital.service';

export const handleGetDoctorHospitalByDoctorId = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.query;

        const response = await getDoctorHospitalByDoctorId({ id });
        // const hospitals = await getHospitalList();

        res.status(200).json({ data: response });
    } catch (ex) {
        next(ex);
    }
}

export const handleAddDoctorsHospital = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await addDoctorsHospital(req.body)
        res.status(200).json({ message: 'Doctor-Hospitals created successfully' })
    } catch (ex) {
        next(ex);
    }
}