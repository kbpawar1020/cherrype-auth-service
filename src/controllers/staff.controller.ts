import { NextFunction, Request, Response } from 'express';
import { getAllTimeSlotsByDoctorId } from '../services/booking-service.service';
import {
    getStaff,
    getDoctorBasedOnFilter,
    getDoctorById,
    getPracticeStaffByDoctorId,
    getRecentDoctorList,
} from '../services/staff.service';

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
        // console.log(data);
        /* eslint-disable no-await-in-loop */
        for (let i = 0; i < data?.rows.length; i++) {
            const doctorId = data?.rows[i]?.id;
            const timeslot = await getAllTimeSlotsByDoctorId(doctorId, req.headers.authorization!)
            if (timeslot.doctorId !== null) {
                timeslot.data.isPracticeTimeAvilable = true;
            } else {
                timeslot.data[i].isPracticeTimeAvilable = false;
            }
            for (let t = 0; t < timeslot.data.data.length; t++) {
                console.log("timeslot-id------>>>>>>", timeslot?.data.data[t].isPracticeTimeAvilable);
            }
            // console.log("timeslot",timeslot);

            // console.log(" timeslot.isPracticeTimeAvilable", timeslot.data.isPracticeTimeAvilable = true);

            // console.log("element------------", doctorId);
        }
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
        const data = await getDoctorById(id);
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
        res.status(200).json({ data });
    } catch (ex) {
        next(ex);
    }
}