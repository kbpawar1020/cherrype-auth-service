import { NextFunction, Request, Response } from 'express';
import {  createUser, findOrCreateUser, getAllUsers, getUser, getUserByEmailId } from '../services/user.service';

export const handleCreateUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    try {
        await createUser(req.body);
        res.status(200).json({ message: "user created successfully" });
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
        const User = await getUser({ id: req.params.id });
        res.status(200).json(User)
    } catch (ex) {
        next(ex);
    }
}

export const getUserByEmailIds = async (req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const User = await getUserByEmailId({ email: req.params.email });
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
