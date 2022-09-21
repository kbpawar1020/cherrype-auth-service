

import { NextFunction, Request, Response } from 'express';
import { createUser } from '../services/user.service';

export const handleCreateDoctor = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { first_name, middle_name,last_name,phone_number,email, password, roleId,specialization,years_of_experience, } = req.body;
    try {
        const user = await createUser(email, password, roleId);
        res.status(200).json(user);
    } catch (ex) {
        next(ex);
    }
};
