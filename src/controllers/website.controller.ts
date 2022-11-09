import { NextFunction, Request, Response } from 'express';
import { createSubscribe, createUserEnquiry } from '../services/website.service';


export const handleCreateEnquiry = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const resp = await createUserEnquiry(req.body);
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
        const email = req.query.email
        const resp = await createSubscribe(email);
        res.status(200).json({ message: resp });
    } catch (ex) {
        next(ex);
    }
}