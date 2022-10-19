import { NextFunction, Request, Response } from 'express';
import { addQuickResponseCode, generateQR } from '../services/quickResponseCode.service';
import {
    createUser,
    deleteUser,
    getAllUsers,
    editUser,
    getUserDetails,
    getUserDetailsByUserIds,
    getAdminList,
} from '../services/user.service';

const base62x = require('base62x');

export const handleCreateUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userData = await createUser(req.body);
        const { qrType } = req.body;
        const doctorId = userData?.data?.dataValues?.id;
        const encodedDoctorId = base62x.encode(doctorId);
        const data = await generateQR(encodedDoctorId);
        const qrdata = await addQuickResponseCode(data.Location, doctorId, qrType);
        res.status(200).json({ userData, data, qrdata });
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
        const User = await getUserDetails({ id: req.params.id });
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
        await deleteUser(req.params);
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (ex) {
        next(ex);
    }
};

export const handleEditUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await editUser(req, next);
        res.status(200).json({ message: 'User Edited successfully.' });
    } catch (ex) {
        next(ex);
    }
};

export const handleGetUserDetails = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const data = await getUserDetailsByUserIds(req.body);
        res.status(200).json({ data });
    } catch (ex) {
        next(ex);
    }
};

export const handleGetAdminList = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const pageSize = Number(req.query.pageSize) || 10;
        const pageNumber = Number(req.query.pageNumber) || 1;
        const data = await getAdminList(pageSize, pageNumber);
        res.status(200).json({ data });
    } catch (ex) {
        next(ex);
    }
};
