import express from 'express';
import {
    handleAuthOTPInit,
    handleAuthOTPVerify,
    handleForgotPassword,
    handleGetCurrentUser,
    handleGetCurrentUserPermission,
    handleResetPassword,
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
authRouter.post(ROUTES.RESET_PASSWORD, handleResetPassword);
authRouter.get(ROUTES.FORGOT_PASSWORD, handleForgotPassword);
authRouter.get(ROUTES.CURRENT_USER_PERMISSION, handleGetCurrentUserPermission);

export default authRouter;
