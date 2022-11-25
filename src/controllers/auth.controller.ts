import { NextFunction, Request, Response } from 'express';
import passport from 'passport';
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
    decryptData,
    encode,
    generateAccessToken,
    generateOTP,
    generateRefreshToken,
    verifyRefreshToken,
} from '../shared/utils/auth-utils';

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

            currentUser.dataValues.userDetail.panNumber = currentUser.dataValues.userDetail.panNumber
                ? await decryptData(currentUser.dataValues.userDetail.panNumber)
                : '';
            currentUser.dataValues.userDetail.aadharNumber = currentUser.dataValues.userDetail.aadharNumber
                ? await decryptData(currentUser.dataValues.userDetail.aadharNumber)
                : '';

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
