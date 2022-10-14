import { NextFunction, Request, Response } from 'express';
import {
    addDoctorReview,
    getPatientReviewByDoctorId,
} from '../services/review.service';

export const handleAddDoctorReview = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const resp = await addDoctorReview(req.body, req.user);
        res.status(200).json(resp);
    } catch (ex) {
        next(ex);
    }
};

export const handleGetDoctorReview = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const reviewData = await getPatientReviewByDoctorId(req.user);
        res.status(200).json(reviewData);
    } catch (ex) {
        next(ex);
    }
};
