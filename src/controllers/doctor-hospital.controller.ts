import { NextFunction, Request, Response } from 'express';
import { createDoctorHospitals, getDoctorHospitalByDoctorId } from '../services/doctor-hospital.service';

export const handleGetDoctorHospitalByDoctorId = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.query;
        const response = await getDoctorHospitalByDoctorId({ doctorId: id });
        res.status(200).json({ data: response });
    } catch (ex) {
        next(ex);
    }
}

export const handleCreateDoctorHospitals = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await createDoctorHospitals(req.body)
        res.status(200).json({ message: 'Doctor-Hospitals created successfully' })
    } catch (ex) {
        next(ex);
    }
}