import express from 'express';
import {
    handleCreateUser,
    handleGetAllUsers,
    handleGetUser,
    handleDeleteUser,
    handleEditUser,
    handleGetUserDetails,
    handleGetAdminList,
    handleCreateFeedback,
} from '../controllers/user.controller';
import {
    ADMIN_ROUTE,
    EMPTY_ROUTE,
    FEEDBACK_ROUTE,
    ID_ROUTE,
    NAME_ROUTE,
} from '../shared/constants/url';

const userRouter = express.Router();

userRouter.post(EMPTY_ROUTE, handleCreateUser);
userRouter.get(ADMIN_ROUTE, handleGetAdminList);
userRouter.get(EMPTY_ROUTE, handleGetAllUsers);
userRouter.get(ID_ROUTE, handleGetUser);
userRouter.put(ID_ROUTE, handleDeleteUser);
userRouter.put(EMPTY_ROUTE, handleEditUser);
userRouter.post(NAME_ROUTE, handleGetUserDetails);
userRouter.post(FEEDBACK_ROUTE, handleCreateFeedback)

export default userRouter;
