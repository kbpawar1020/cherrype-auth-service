import { NextFunction, Request, Response } from 'express';
import { createDoctor } from '../services/doctor.service';
import { createUser } from '../services/user.service';

export const handleCreateDoctor = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const user = await createUser(req.body);
        if (user) {
            await createDoctor(req.body);
        }
        res.status(200).json({ message: "doctor added successfully" });
    } catch (ex) {
        next(ex);
    }
};
