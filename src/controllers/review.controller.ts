import { NextFunction, Request, Response } from 'express';
import { addDoctorReview, getPatientReviewByDoctorId } from '../services/review.service';

export const handleAddDoctorReview = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await addDoctorReview(req.body, req.user);
        res.status(200).json({ message: 'review added successfully' });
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
        const pageSize = Number(req.query.pageSize) || 5;
        const pageNumber = Number(req.query.pageNumber) || 1;
        const reviewData = await getPatientReviewByDoctorId(req.user, pageSize, pageNumber);
        res.status(200).json(reviewData);
    } catch (ex) {
        next(ex);
    }
};
