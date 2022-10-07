import { NextFunction, Request, Response } from 'express';
import { getAllRoles } from '../services/role.service';

export const handleGetRoles = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const allRoles = await getAllRoles();
        res.status(200).json(allRoles);
    } catch (ex) {
        next(ex);
    }
};
