import express from 'express';
import {
    handleCreateUser,
    handleGetAllUsers,
    handleGetUser,
    handleDeleteUser,
    handleEditUser,
    handleGetUserDetailsById,
} from '../controllers/user.controller';
import { EMPTY_ROUTE, ID_ROUTE, NAME_ROUTE } from '../shared/constants/url';

const userRouter = express.Router();

userRouter.post(EMPTY_ROUTE, handleCreateUser);
userRouter.get(EMPTY_ROUTE, handleGetAllUsers);
userRouter.get(ID_ROUTE, handleGetUser);
userRouter.put(ID_ROUTE, handleDeleteUser);
userRouter.put(EMPTY_ROUTE, handleEditUser);
userRouter.post(NAME_ROUTE, handleGetUserDetailsById);

export default userRouter;
