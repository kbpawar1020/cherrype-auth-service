import { NextFunction, Request, Response } from 'express';
import {
    addDoctorReview,
    getAllPatientCommentByDoctorId,
    getDoctorRatingByUserId,
    getDoctorTotalRating,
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
        const pageSize = Number(req.query.pageSize) || 5;
        const pageNumber = Number(req.query.pageNumber) || 1;
        const reviewData = await getPatientReviewByDoctorId(
            req.user,
            pageSize,
            pageNumber
        );
        res.status(200).json(reviewData);
    } catch (ex) {
        next(ex);
    }
};

export const handleGetDoctorComment = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const pageSize = Number(req.query.pageSize) || 5;
        const pageNumber = Number(req.query.pageNumber) || 1;
        const commentData = await getAllPatientCommentByDoctorId(
            req.params.doctorId,
            pageSize,
            pageNumber
        );
        res.status(200).json(commentData);
    } catch (ex) {
        next(ex);
    }
};

export const handleGetDoctorAverageRating = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const avgRatingData = await getDoctorTotalRating(req.params.doctorId);
        res.status(200).json(avgRatingData);
    } catch (ex) {
        next(ex);
    }
};
export const handleGetDoctorRating = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const ratingData = await getDoctorRatingByUserId(
            req.params.doctorId,
            req.user
        );
        res.status(200).json(ratingData);
    } catch (ex) {
        next(ex);
    }
};
