import express from 'express';
import { findOrCreateUsers, getUserByEmailIds, handleCreateUser, handleGetAllUsers, handleGetUsers } from '../controllers/user.controller';
import { USER_ROUTE } from '../shared/constants/url';

const userRouter = express.Router();

userRouter.post(USER_ROUTE.CREATEUSER, handleCreateUser);
userRouter.get(USER_ROUTE.GETALLUSER, handleGetAllUsers);
userRouter.post(USER_ROUTE.GETUSER, handleGetUsers);
userRouter.post(USER_ROUTE.GETUSERBYEMAILID, getUserByEmailIds);
userRouter.post(USER_ROUTE.FINDORCREATEUSER, findOrCreateUsers);

export default userRouter;
