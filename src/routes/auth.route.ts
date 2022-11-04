import express from 'express';
import {
    handleAuthOTPInit,
    handleAuthOTPVerify,
    handleGetCurrentUser,
    handleGetCurrentUserPermission,
    handleSignInViaEmailIdPassword,
    refreshAccessToken,
} from '../controllers/auth.controller';
import { ROUTES } from '../shared/constants/url';

const authRouter = express.Router();

authRouter.post(ROUTES.TOKEN, handleSignInViaEmailIdPassword);
authRouter.post(ROUTES.TOKEN_REFRESH, refreshAccessToken);
authRouter.post(ROUTES.OTP_INIT, handleAuthOTPInit);
authRouter.post(ROUTES.OTP_VERIFY, handleAuthOTPVerify);
authRouter.get(ROUTES.CURRENT_USER, handleGetCurrentUser);
authRouter.get(ROUTES.CURRENT_USER_PERMISSION, handleGetCurrentUserPermission);

export default authRouter;
