import { NextFunction, Request, Response } from 'express';
import { getAllTimeSlotsByDoctorId, getHospitalList } from '../services/booking-service.service';
import { addDoctorsHospital, checkHospitalExists, deleteHospitalByDoctorId, getDoctorHospitalByDoctorId, setPrimaryHospitalByDoctorId } from '../services/doctor-hospital.service';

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
        const { doctorId, hospitalId } = req.body;
        const isExists = await checkHospitalExists(doctorId, hospitalId)
        if (!isExists) {
            await addDoctorsHospital(req.body);
            res.status(200).json({ message: 'Doctor-Hospital Saved Successfully' });
        }
        else {
            res.status(500).json({ message: 'Hospital already present in your list' });
        }
    } catch (ex) {
        next(ex);
    }
}

export const handleDeleteHospitalByDoctorId = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { doctorId, hospitalId } = req.body;
        const practiceTime = await getAllTimeSlotsByDoctorId(doctorId, req.headers.authorization!)
        const doctorsPracticeTimeHospitals = practiceTime?.data?.data;
        const hospitals = doctorsPracticeTimeHospitals[0]?.practiceTimeSchedules.filter((hp: any) => hp.hospitalId === hospitalId)
        if (hospitals.length === 0) {
            const deleteHospital = await deleteHospitalByDoctorId(doctorId, hospitalId);
            res.status(200).json({ data: deleteHospital, message: 'Doctor-Hospital Deleted Successfully' });
        } else {
            res.status(500).json({ message: 'Hospital is saved in practice time' })
        }
    } catch (ex) {
        next(ex);
    }
}

export const handleSetPrimaryHospitalByDoctorId = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id, doctorId } = req.query;
        const { isPrimary } = req.body
        const response = await getDoctorHospitalByDoctorId(doctorId);
        const doctorHospitalList = JSON.parse(JSON.stringify(response));
        const isPrimaryHospital = doctorHospitalList.filter((item: any) => item?.isPrimary === true);
        if (isPrimaryHospital.length > 0) {
            const primaryId = isPrimaryHospital[0]?.id;
            const setPrimary = false;
            await setPrimaryHospitalByDoctorId(primaryId, setPrimary);
        }
        await setPrimaryHospitalByDoctorId(id, isPrimary);
        res.status(200).json({ message: 'Primary hospital saved successfully' });
    } catch (ex) {
        next(ex);
    }
}