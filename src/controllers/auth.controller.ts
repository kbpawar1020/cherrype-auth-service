import { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';
import passport from 'passport';
import JWT from 'jsonwebtoken';
import HTTPResponse from '../interfaces/http-response.success';
import { getDoctorTotalRating } from '../services/review.service';
import { getRoleById, getRoleByName } from '../services/role.service';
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
import { ADMIN, DOCTOR, PATIENT } from '../shared/constants/common-constants';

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
import { sendMail } from '../shared/utils/email';
import { getAccountSetupEmailBody } from '../shared/email-templates/email-template';
import { JWT_ISSUER, ONBOARD_DOCTOR_PASSWORD_ACCESS_TOKEN, ONBOARD_DOCTOR_PASSWORD_EXPIRY_SECONDS } from '../config/env.config';
import db from '../models';

const {
    BadRequestError,
    InvalidCredentialsError,
    NotAuthorizedError,
} = require('express-typescript-common');

const User: any = db.user;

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
        const user = await User.findOne({ where: { phoneNumber }, raw: true })
        if (!user) {
            await createUser({ phoneNumber, roleId: role.id, typeOfUser: PATIENT, pinCode: 0 });
        }
        const { otp, expiry } = generateOTP(phoneNumber);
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
        const user = await getUserByEmailId({ email, deleted: false, active: true });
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

/* eslint-disable consistent-return */
export const handleSignInViaEmailIdPasswordforMobile = async (
    req: Request,
    res: Response<HTTPResponse>,
    next: NextFunction
) => {
    try {
        const { email, password } = req.body;
        const user = await getUserByEmailId({ email, deleted: false, active: true });
        if (!user) {
            throw new InvalidCredentialsError('Invalid email or password');
        }
        const role = await getRoleById(user?.dataValues?.roleId)

        if (role.name !== ADMIN && role.name !== PATIENT) {
            const verifiedPassword = await comparePassword(
                user.password,
                password
            );

            if (!verifiedPassword) {
                throw new InvalidCredentialsError('Invalid email or password');
            }

            const accessToken = generateAccessToken(user);
            const refreshToken = generateRefreshToken(user);

            return res.status(200).json({
                data: {
                    accessToken,
                    refreshToken,
                },
            });
        }
        throw new InvalidCredentialsError('Invalid email or password');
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

export const handleRenderForgotPassword = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        res.render('reset-password', {
            locals: {
                errorMessage: '',
                successMessage: '',
            },
        }); 
    } catch (ex) {
        next(ex);
    }
}

export const handleSubmitForgotPassword = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { email } = req.body;
        const roleId = {
            [Op.ne]: 5
        }
        const user = await getUserByEmailId({ email, deleted: false, roleId })
        let message;
        if (!user) {
            res.render('reset-password', {
                locals: {
                    errorMessage: 'Cannot found user with given Email Id.',
                    successMessage: '',
                    email: 'email',
                },
            });
        }
        else {
            res.render('reset-password', {
                locals: {
                    errorMessage: '',
                    successMessage: 'Check your email inbox and open the link we sent to continue.',
                    email: '',
                },
            });
            const domain = JWT_ISSUER;
            const payload = {
                id: user.id
            }
            const secret = String(ONBOARD_DOCTOR_PASSWORD_ACCESS_TOKEN);
            const options: JWT.SignOptions = {
                algorithm: 'HS256',
                expiresIn: ONBOARD_DOCTOR_PASSWORD_EXPIRY_SECONDS,
                issuer: JWT_ISSUER,
            };
            const token = JWT.sign(payload, secret, options);
            const firstName = user?.firstName;
            const advanceFormLink = `${domain}/onboard/doctor/setup-account/${token}`;
            const headerMessage = 'Set Up Password and login with your credentials.';
            const isMailSent = await sendMail(email, "CherryPe | Setup Account", getAccountSetupEmailBody(firstName, advanceFormLink, headerMessage), '');
            if (isMailSent) {
                message = 'Password reset link has been forwarded.'
            }
            else {
                message = 'Error occurred to send mail.';
            }
            res.status(200).json({ message });
        }
    } catch (ex) {
        next(ex);
    }
}