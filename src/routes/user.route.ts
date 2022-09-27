import express from 'express';
import {
    handleCreateUser,
    handleGetAllUsers,
    handleGetUser,
    handleDeleteUser
} from '../controllers/user.controller';
import { EMPTY_ROUTE, ID_ROUTE } from '../shared/constants/url';

const userRouter = express.Router();

userRouter.post(EMPTY_ROUTE, handleCreateUser);
userRouter.get(EMPTY_ROUTE, handleGetAllUsers);
userRouter.get(ID_ROUTE, handleGetUser);
userRouter.delete(ID_ROUTE, handleDeleteUser);

export default userRouter;
