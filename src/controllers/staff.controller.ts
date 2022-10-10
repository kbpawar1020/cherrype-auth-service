import { NextFunction, Request, Response } from 'express';
import {
    getDoctors,
    getDoctorBasedOnFilter,
    getDoctorsById,
} from '../services/staff.service';

export const getDoctorDetails = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const roleType = String(req.query.roleType);
        const data = await getDoctors(roleType);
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
        const data = await getDoctorsById(id);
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
