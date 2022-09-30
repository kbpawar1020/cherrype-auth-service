import { NextFunction, Request, Response } from 'express';
import { getDoctors, getDoctorBasedOnFilter } from '../services/staff.service';

export const getDoctorDeatils = async (req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const allDoctor = await getDoctors();
        res.status(200).json(allDoctor)
    } catch (ex) {
        next(ex);
    }
}

export const getDoctorFilterDetails = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const searchKey = String(req.query.searchKey);
        const allDoctor = await getDoctorBasedOnFilter(searchKey);
        res.status(200).json(allDoctor);
    } catch (ex) {
        next(ex);
    }
};
