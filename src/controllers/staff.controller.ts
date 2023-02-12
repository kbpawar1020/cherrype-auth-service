import { NextFunction, Request, Response } from 'express';
import { getDistance } from 'geolib';
import { getAllTimeSlots, getHospitalById } from '../services/booking-service.service';
import {
    getStaff,
    getDoctorBasedOnFilter,
    getDoctorById,
    getPracticeStaffByDoctorId,
    getRecentDoctorList,
    getDoctorBySymptoms,
} from '../services/staff.service';
import { SYMPTOMS_TYPE, SYMPTONS } from '../shared/constants/common-constants';

export const getStaffDetails = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const pageSize = Number(req.query.pageSize) || 5;
        const pageNumber = Number(req.query.pageNumber) || 1;
        const topFiveRatedFlag = req.query.topFiveRatedFlag || false
        const roleType = String(req.query.roleType);
        const data = await getStaff(roleType, pageSize, pageNumber, Boolean(topFiveRatedFlag));
        const practiceTimeSavedDoctorsResponse = await getAllTimeSlots(req.headers.authorization!)
        const practiceTimeSavedDoctors = practiceTimeSavedDoctorsResponse.data.data;
        const doctorsHavePracticeTime: any = [];
        data.rows.forEach((element: any) => {
            const doctor = practiceTimeSavedDoctors.find((ptd: any) => ptd.doctorId === element.id);
            if (doctor) {
                doctorsHavePracticeTime.push(element);
            }
        });
        data.rows = doctorsHavePracticeTime;
        data.count = doctorsHavePracticeTime.length;
        res.status(200).json({ data });
    } catch (ex) {
        next(ex);
    }
};

export const getDoctorDetailsById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;
        const { longitude, latitude } = req.query;
        let primaryHospital: any = {};
        const data = await getDoctorById(id);
        const hospitalId = data?.doctorHospital?.hospitalId;
        if (hospitalId) {
            const hospitalResponse = await getHospitalById(hospitalId, req.headers.authorization!);
            primaryHospital = hospitalResponse.data.data;
            const distance = getDistance(
                { latitude: String(latitude), longitude: String(longitude) },
                { latitude: primaryHospital.latitude, longitude: primaryHospital.longitude }
            )
            data.doctorHospital.dataValues.hospital = primaryHospital;
            data.doctorHospital.dataValues.hospital.distance = distance;
        }
        res.status(200).json({ data });
    } catch (ex) {
        next(ex);
    }
};

export const getStaffByDoctorId = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const pageSize = Number(req.query.pageSize) || 5;
        const pageNumber = Number(req.query.pageNumber) || 1;
        const { doctorId } = req.params;
        const data = await getPracticeStaffByDoctorId(
            pageSize,
            pageNumber,
            doctorId
        );
        res.status(200).json({ data });
    } catch (ex) {
        next(ex);
    }
};

export const getDoctorFilterDetails = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const searchKey = String(req.query.searchKey);
        const data = await getDoctorBasedOnFilter(searchKey);
        res.status(200).json({ data });
    } catch (ex) {
        next(ex);
    }
};

export const handleGetRecentDoctorList = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const pageSize = Number(req.query.pageSize) || 5;
        const pageNumber = Number(req.query.pageNumber) || 1;
        const data = await getRecentDoctorList(pageSize, pageNumber);
        const practiceTimeSavedDoctorsResponse = await getAllTimeSlots(req.headers.authorization!)
        const practiceTimeSavedDoctors = practiceTimeSavedDoctorsResponse.data.data;
        const doctorsHavePracticeTime: any = [];
        data.rows.forEach((element: any) => {
            const doctor = practiceTimeSavedDoctors.find((ptd: any) => ptd.doctorId === element.id);
            if (doctor) {
                doctorsHavePracticeTime.push(element);
            }
        });
        data.rows = doctorsHavePracticeTime;
        data.count = doctorsHavePracticeTime.length;
        res.status(200).json({ data });
    } catch (ex) {
        next(ex);
    }
}

export const handleGetDoctosBySymptoms = async (
    req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const { symptom } = req.params;
        const specialization = SYMPTOMS_TYPE[symptom];
        const doctorList = await getDoctorBySymptoms(specialization);
        res.status(200).json({ data: doctorList });
    } catch (ex) {
        next(ex);
    }
}

export const handleGetSymptoms = async (
    req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const symptomsData = SYMPTONS;
        res.status(200).json({ data: symptomsData });
    } catch (ex) {
        next(ex);
    }
}