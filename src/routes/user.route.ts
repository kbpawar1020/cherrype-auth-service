import express from 'express';
import {
    handleCreateUser,
    handleGetAllUsers,
    handleGetUser,
    handleDeleteUser,
    handleEditUser,
    handleGetUserDetails,
    handleGetAdminList,
    handleRegenerateQrCode,
} from '../controllers/user.controller';
import {
    ADMIN_ROUTE,
    EMPTY_ROUTE,
    ID_ROUTE,
    NAME_ROUTE,
    QR_ROUTE,
} from '../shared/constants/url';

const userRouter = express.Router();

userRouter.post(EMPTY_ROUTE, handleCreateUser);
userRouter.get(ADMIN_ROUTE, handleGetAdminList);
userRouter.get(EMPTY_ROUTE, handleGetAllUsers);
userRouter.get(ID_ROUTE, handleGetUser);
userRouter.put(ID_ROUTE, handleDeleteUser);
userRouter.put(EMPTY_ROUTE, handleEditUser);
userRouter.post(NAME_ROUTE, handleGetUserDetails);
userRouter.post(QR_ROUTE, handleRegenerateQrCode);

export default userRouter;
