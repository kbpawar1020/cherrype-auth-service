import { NextFunction, Request, Response } from 'express';
import { addDoctorReview } from '../services/review.service';

export const handleAddDoctorReview = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await addDoctorReview(req.body);
        res.status(200).json({ message: 'review added successfully' });
    } catch (ex) {
        next(ex);
    }
};
