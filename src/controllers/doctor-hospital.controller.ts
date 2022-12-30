import { NextFunction, Request, Response } from 'express';
import { getHospitalList } from '../services/booking-service.service';
import { checkHospitalExists, getDoctorHospitalByDoctorId } from '../services/doctor-hospital.service';

export const handleGetDoctorHospitalByDoctorId = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;
        const response = await getDoctorHospitalByDoctorId(id);
        const doctorHospitalList = JSON.parse(JSON.stringify(response));
        const hospitalList = await getHospitalList();
        const hospitals = hospitalList?.data?.data;
        for (let i = 0; i < doctorHospitalList.length; i++) {
            const hospital = hospitals.find((h: any) => h.id === doctorHospitalList[i].hospitalId);
            doctorHospitalList[i].hospital = hospital;
        }
        res.status(200).json({ data: doctorHospitalList });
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
        const { id, hospitalId } = req.body;
        const isExists = await checkHospitalExists(id, hospitalId)
        console.log("isExists", isExists);
        // await addDoctorsHospital(req.body);
        res.status(200).json({ message: 'Doctor-Hospitals created successfully' })
    } catch (ex) {
        next(ex);
    }
}