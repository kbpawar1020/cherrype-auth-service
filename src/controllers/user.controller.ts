import { NextFunction, Request, Response } from 'express';
import { createUser, findOrCreateUser, getAllUsers, getUser,getUserByEmailId } from '../services/user.service';

export const handleCreateUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const {first_name,middle_name,last_name, phone_number, email, password, role_id,active } = req.body;
    try {
        const user = await createUser(first_name,middle_name,last_name, phone_number, email, password, role_id,active);
        res.status(200).json(user);
    } catch (ex) {
        next(ex);
    }
};

export const handleGetAllUsers = async (req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const allUser = await getAllUsers();
        res.status(200).json(allUser)
    } catch (ex) {
        next(ex);
    }
}

export const handleGetUsers = async (req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const User = await getUser(req.body.user_id);
        res.status(200).json(User)
    } catch (ex) {
        next(ex);
    }
}

export const getUserByEmailIds = async (req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const User = await getUserByEmailId(req.body.email);
        res.status(200).json(User)
    } catch (ex) {
        next(ex);
    }
}

export const findOrCreateUsers = async (req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const User = await findOrCreateUser(req.body.id);
        res.status(200).json(User)
    } catch (ex) {
        next(ex);
    }
}
