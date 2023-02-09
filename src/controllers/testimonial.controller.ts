import { NextFunction, Request, Response } from 'express';
import { createTestimonial, getTestimonial, updateTestimonialById } from '../services/testimonial.service';

export const handleCreateTestimonial = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { name, age, designation, message, profilePhoto } = req.body;
        const resp = await createTestimonial(name, age, designation, message, profilePhoto);
        res.status(200).json({ message: 'Testimonial created successfully', data: resp });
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

export const handleUpdateTestimonialById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params
        const { name, age, designation, message, profilePhoto } = req.body;
        await updateTestimonialById(id, name, age, designation, message, profilePhoto);
        res.status(200).json({ message: 'Testimonial updated successfully' });
    } catch (ex) {
        next(ex);
    }
}