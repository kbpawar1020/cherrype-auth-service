import { NextFunction, Request, Response } from 'express';
import { createSubscribe, createUserEnquiry } from '../services/website.service';


export const handleCreateEnquiry = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { name } = req.body;
        const { email } = req.body;
        const { phoneNumber } = req.body;
        const { subject } = req.body;
        const { message } = req.body;
        const resp = await createUserEnquiry(name, email, phoneNumber, subject, message);
        res.status(200).json(resp);
    } catch (ex) {
        next(ex);
    }
};

export const handleSubscribe = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { email } = req.query
        const resp = await createSubscribe(email);
        res.status(200).json({ message: resp });
    } catch (ex) {
        next(ex);
    }
}