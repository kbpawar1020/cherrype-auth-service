import { NextFunction, Request, Response } from "express";
import { getAllDoctors } from "../services/doctor.service";
import { SPECIALIZATIONS } from "../shared/constants/common-constants";

export const handleGetAllDoctors = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const pageSize = Number(req.query.pageSize) || 10;
        const pageNumber = Number(req.query.pageNumber) || 1;
        const response = await getAllDoctors(pageSize, pageNumber);
        res.status(200).json({ data: response });
    } catch (ex) {
        next(ex);
    }
}

export const handleGetSpecializations = (
    req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const response = SPECIALIZATIONS;
        res.status(200).json({ data: response, message: "Specialization list" });
    }
    catch (ex) {
        next(ex);
    }
}