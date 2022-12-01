import { NextFunction, Request, Response } from 'express';
import { createFeedback } from '../services/feedback.service';

export const handleCreateFeedback = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await createFeedback(req.body)
        res.status(200).json({ message: "We Appreciate your Feedback. CherryPe will get in touch with you." });
    } catch (ex) {
        next(ex);
    }
}