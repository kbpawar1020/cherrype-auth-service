import { NextFunction, Request, Response } from 'express';
import { createUser, deleteUser, getAllUsers, getUser } from '../services/user.service';

export const handleCreateUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await createUser(req.body);
        res.status(200).json({ message: 'User created successfully' });
    } catch (ex) {
        next(ex);
    }
};

export const handleGetAllUsers = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const allUser = await getAllUsers();
        res.status(200).json(allUser);
    } catch (ex) {
        next(ex);
    }
};

export const handleGetUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const User = await getUser({ id: req.params.id });
        res.status(200).json(User);
    } catch (ex) {
        next(ex);
    }
};

export const handleDeleteUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await deleteUser({ id: req.params.id });
        res.status(200).json({ message: 'User deleted successfully' });
    }
    catch (ex) {
        next(ex);
    }
}