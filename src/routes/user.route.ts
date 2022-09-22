import express from 'express';
import { findOrCreateUsers, getUserByEmailIds, handleCreateUser, handleGetAllUsers, handleGetUsers } from '../controllers/user.controller';
import { EMPTY_ROUTE } from '../shared/constants/url';

const userRouter = express.Router();

userRouter.post(EMPTY_ROUTE.CREATEUSER, handleCreateUser);
userRouter.post(EMPTY_ROUTE.GETALLUSER, handleGetAllUsers);
userRouter.post(EMPTY_ROUTE.GETUSER, handleGetUsers);
userRouter.post(EMPTY_ROUTE.GETUSERBYEMAILID, getUserByEmailIds);
userRouter.post(EMPTY_ROUTE.FINDORCREATEUSER, findOrCreateUsers);

export default userRouter;
