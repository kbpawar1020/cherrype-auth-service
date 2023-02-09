import { NextFunction, Request, Response } from 'express';
import { createTestimonial, getTestimonial } from '../services/testimonial.service';

export const handleCreateTestimonial = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { name, age, designation, message, profilePhoto } = req.body;
        const resp = await createTestimonial(name, age, designation, message, profilePhoto);
        res.status(200).json(resp);
    } catch (ex) {
        next(ex);
    }
};

export const handleGetTestimonial = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const data = await getTestimonial();
        res.status(200).json(data);
    } catch (ex) {
        next(ex);
    }
}