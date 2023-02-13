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
    handleGetQrCode,
    handleChangeActiveInactiveDoctor,
    handleGetFAQDetails,
} from '../controllers/user.controller';
import {
    ACTIVE_INACTIVE,
    ADMIN_ROUTE,
    EMPTY_ROUTE,
    FAQ,
    GET_QR_ROUTE,
    ID_ROUTE,
    NAME_ROUTE,
    QR_ROUTE,
} from '../shared/constants/url';

const userRouter = express.Router();

userRouter.get(FAQ, handleGetFAQDetails);
userRouter.post(EMPTY_ROUTE, handleCreateUser);
userRouter.get(ADMIN_ROUTE, handleGetAdminList);
userRouter.get(EMPTY_ROUTE, handleGetAllUsers);
userRouter.put(ACTIVE_INACTIVE, handleChangeActiveInactiveDoctor);
userRouter.get(ID_ROUTE, handleGetUser);
userRouter.put(ID_ROUTE, handleDeleteUser);
userRouter.put(EMPTY_ROUTE, handleEditUser);
userRouter.post(NAME_ROUTE, handleGetUserDetails);
userRouter.post(QR_ROUTE, handleRegenerateQrCode);
userRouter.get(GET_QR_ROUTE, handleGetQrCode);

export default userRouter;
