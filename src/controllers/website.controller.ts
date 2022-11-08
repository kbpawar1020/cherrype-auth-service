import { NextFunction, Request, Response } from 'express';

export const handleCreateEnquiry = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        //  const resp = await createUserEnquiry(req.body);
        // res.status(200).json(resp);
    } catch (ex) {
        next(ex);
    }
};