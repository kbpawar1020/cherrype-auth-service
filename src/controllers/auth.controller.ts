import { NextFunction, Request, Response } from 'express';
import passport from 'passport';
import JWT from 'jsonwebtoken';
import HTTPResponse from '../interfaces/http-response.success';
import { getDoctorTotalRating } from '../services/review.service';
import { getRoleByName } from '../services/role.service';
import { sendAuthInitOTPSMS } from '../services/sms.service';
import {
    createUserOTP,
    findUserOTP,
    markUserOTPAsVerified,
} from '../services/user-otp.service';
import {
    createUser,
    getCurrentUserPermission,
    getUser,
    getUserByEmailId,
} from '../services/user.service';
import { DOCTOR, PATIENT } from '../shared/constants/common-constants';

import {
    comparePassword,
    decode,
    encode,
    generateAccessToken,
    generateOTP,
    generateRefreshToken,
    verifyRefreshToken,
} from '../shared/utils/auth-utils';
import { resetPassword } from '../services/auth.service';
import { forgotPasswordEmailContent } from '../shared/email-templates/forgot-password';
import { sendMail } from '../shared/utils/email';

const {
    BadRequestError,
    InvalidCredentialsError,
    NotAuthorizedError,
} = require('express-typescript-common');

export const handleAuthOTPInit = async (
    req: Request,
    res: Response<HTTPResponse>,
    next: NextFunction
) => {
    try {
        const { phoneNumber } = req.body;

        if (!phoneNumber) {
            throw new BadRequestError('phoneNumber is required');
        }

        const role = await getRoleByName(PATIENT)
        await createUser({ phoneNumber, roleId: role.id, typeOfUser: PATIENT, pinCode: 0 });

        const { otp, expiry } = generateOTP();
        const userOTPRecord = await createUserOTP(otp, expiry);

        const details = {
            timestamp: new Date(),
            key: phoneNumber,
            id: userOTPRecord.id,
        };
        const encoded = encode(JSON.stringify(details));
        await sendAuthInitOTPSMS(phoneNumber, otp);
        res.status(200).json({ data: encoded });
    } catch (ex) {
        next(ex);
    }
};

export const handleAuthOTPVerify = async (
    req: Request,
    res: Response<HTTPResponse>,
    next: NextFunction
) => {
    try {
        const { phoneNumber, verificationKey, otp } = req.body;
        if (!phoneNumber) {
            throw new BadRequestError('phoneNumber is required');
        }

        if (!verificationKey) {
            throw new BadRequestError('verificationKey is required');
        }

        if (!otp) {
            throw new BadRequestError('otp is required');
        }

        let decoded;

        try {
            decoded = JSON.parse(decode(verificationKey));
        } catch (err: any) {
            throw new BadRequestError('Bad verificationKey');
        }

        if (decoded.key !== phoneNumber) {
            throw new BadRequestError('OTP was not sent to given phoneNumber');
        }

        const otpRecord = await findUserOTP(decoded.id);

        if (otpRecord) {
            if (otpRecord.verified) {
                throw new BadRequestError('OTP already used');
            } else if (new Date() < otpRecord.expirationTime) {
                if (otp === otpRecord.otp) {
                    await markUserOTPAsVerified(otpRecord);
                    const user = await getUser({ phoneNumber });
                    if (user && user.id) {
                        const accessToken = generateAccessToken(user);
                        const refreshToken = generateRefreshToken(user);
                        res.status(200).json({
                            data: {
                                accessToken,
                                refreshToken,
                            },
                        });
                    } else {
                        throw new BadRequestError(
                            'No user phone with given phoneNumber'
                        );
                    }
                } else {
                    throw new BadRequestError('OTP Not matched');
                }
            } else {
                throw new BadRequestError('OTP expired');
            }
        } else {
            throw new BadRequestError('Bad request');
        }
    } catch (ex) {
        next(ex);
    }
};

export const handleSignInViaEmailIdPassword = async (
    req: Request,
    res: Response<HTTPResponse>,
    next: NextFunction
) => {
    try {
        const { email } = req.body;
        const user = await getUserByEmailId({ email, deleted: false });
        if (!user) {
            throw new InvalidCredentialsError('Invalid email or password');
        }

        const verifiedPassword = await comparePassword(
            user.password,
            req.body.password
        );

        if (!verifiedPassword) {
            throw new InvalidCredentialsError('Invalid email or password');
        }

        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        res.status(200).json({
            data: {
                accessToken,
                refreshToken,
            },
        });
    } catch (ex) {
        next(ex);
    }
};

export const refreshAccessToken = (
    req: Request,
    res: Response<HTTPResponse>,
    next: NextFunction
) => {
    try {
        const { refreshToken } = req.body;
        const tokenDetails: any = verifyRefreshToken(refreshToken);
        const accessToken = generateAccessToken({ id: tokenDetails.userId });
        res.status(200).json({
            data: {
                accessToken,
            },
        });
    } catch (ex) {
        next(ex);
    }
};

export const handleGetCurrentUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    passport.authenticate(
        'jwt',
        { session: false },
        async (err: any, userId: any) => {
            if (err || !userId) {
                throw new NotAuthorizedError(err?.message ?? 'Unauthorized!');
            }
            const currentUser = await getUser({ id: userId });
            const role = await getRoleByName(DOCTOR);
            if (currentUser.roleId === role.id) {
                currentUser.dataValues.avgRating = (
                    await getDoctorTotalRating(currentUser.id)
                ).avgRating;
            }
            res.status(200).json(currentUser.dataValues);
        }
    )(req, res, next);
};

export const handleGetCurrentUserPermission = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    passport.authenticate(
        'jwt',
        { session: false },
        async (err: any, userId: any) => {
            if (err || !userId) {
                throw new NotAuthorizedError(err?.message ?? 'Unauthorized!');
            }
            const permission: any = {};
            const currentUser = await getUser({ id: userId });
            const currentUserPermission = await getCurrentUserPermission(
                currentUser.roleId
            );
            currentUserPermission.forEach((element: any) => {
                permission[element.permission.value] = true;
            });
            res.status(200).json(permission);
        }
    )(req, res, next);
};

export const handleResetPassword = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const {token} = req.query;
        const {password} = req.body;
        const tokenData = await JWT.verify(
            `${token}`,
            `${process.env.JWT_SECRET_FOR_PASSWORD_RESET_TOKEN}`
        );
        await resetPassword({ tokenData, password });
        res.status(200).json({ message: 'password reset successfully' });
    } catch (ex) {
        next(ex);
    }
};

export const handleForgotPassword = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const {email} = req.params;
        const user = await getUser({ email });
        const token = JWT.sign(
            { userId: user.id },
            `${process.env.JWT_SECRET_FOR_PASSWORD_RESET_TOKEN}`,
            {
                algorithm: 'HS256',
                expiresIn: process.env.JWT_PASSWORD_RESET_TOKEN_EXPIRY_SECONDS,
            }
        );
        const linkExpiryTime =
            process.env.JWT_PASSWORD_RESET_TOKEN_EXPIRY_SECONDS;
        sendMail(
            email,
            `${process.env.EMAIL_SUBJECT}`,
            forgotPasswordEmailContent(
                `${process.env.RESET_PASSWORD_BASE_URL}?token=${token}`,
                `${linkExpiryTime}`,
                `${user.firstName} ${user.lastName}`
            ),
            ''
        );
        res.status(200).json({
            message:
                'Check your email inbox and open the link we sent to continue.',
        });
    } catch (ex) {
        next(ex);
    }
};
