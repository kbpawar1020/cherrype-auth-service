import JWT from 'jsonwebtoken';
import { NextFunction, Request, Response } from 'express';
import { getHospitalById, getHospitalList } from '../services/booking-service.service';
import { ONBOARD_PENDING, RECEIVED, SPECIALIZATIONS } from '../shared/constants/common-constants';
import db from '../models';
import { checkEmailExistInOnboarding, getDoctorOnboardDetailsById, getOnboardDoctorList, OnboardConfirmDoctor, sendOnboardAdvanceFormViaEmail } from '../services/on-board.service';
import {
    JWT_ISSUER, ONBOARD_DOCTOR_ACCESS_TOKEN, ONBOARD_DOCTOR_EXPIRY_SECONDS, ONBOARD_DOCTOR_PASSWORD_ACCESS_TOKEN,
    ONBOARD_DOCTOR_PASSWORD_EXPIRY_SECONDS, DOCTOR_PORTAL_URL
} from '../config/env.config';
import { onboardUploadFile } from './uploadImage.controller';
import { getPasswordHash } from '../shared/utils/auth-utils';
import { checkEmailAndPhoneNumberExits } from '../services/user.service';

const OnboardDoctor: any = db.onboardDoctor;
const User: any = db.user;
export const handleDoctorOnboardBasicFormRender = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const hospitals = await getHospitalList();
        const hospitalList = hospitals?.data?.data?.map((item: any) => ({
            name: item.name,
            id: item.id,
        }));
        const loginURL = DOCTOR_PORTAL_URL;
        const specializations = SPECIALIZATIONS;
        res.render('doctor-onboard-basic-form', {
            locals: {
                successMessage: '',
                linkErrorMessage: '',
                errorMessage: '',
                hospitalList,
                emailId: '',
                mobileNumberValue: '',
                firstName: '',
                lastName: '',
                specializations,
                address1: '',
                address2: '',
                city: '',
                state: '',
                nation: '',
                pincode: '',
                avgTicketSize: '',
                loginURL,
                latitude: '',
                longitude: '',
                mapUrl: '',
                imaNo: '',
                hospitalName: '',
                qualification: '',
            },
        });
    } catch (ex) {
        next(ex);
    }
};

export const handleDoctorOnboardBasicFormSubmit = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const {
        firstName,
        lastName,
        hospitalList,
        specializations,
        address1,
        address2,
        city,
        nation,
        pincode,
        avgTicketSize,
        latitude,
        longitude,
        mapUrl,
        imaNo,
        state,
        hospitalName,
        qualification
    } = req.body;
    const loginURL = DOCTOR_PORTAL_URL;
    const email = req.body.emailId;
    const phoneNumber = req.body.mobileNumber;
    try {
        const status = RECEIVED;
        const isEmailOrPhoneExist = await checkEmailExistInOnboarding(email);
        const typeOfUser = "DOCTOR"
        const isEmailOrPhoneExistInUser = await checkEmailAndPhoneNumberExits(typeOfUser, email, phoneNumber);
        let onboardData;

        if (!(isEmailOrPhoneExist) && !(isEmailOrPhoneExistInUser.status)) {
            if (hospitalList) {
                onboardData = await OnboardDoctor.create({
                    firstName,
                    lastName,
                    hospitalId: hospitalList || "",
                    specialization: specializations,
                    addressLine1: address1,
                    addressLine2: address2,
                    city,
                    state,
                    country: nation,
                    pincode,
                    email,
                    phoneNumber,
                    avgTicketSize,
                    status,
                    latitude,
                    longitude,
                    mapUrl,
                    imaNo,
                    hospitalName,
                    qualification
                });
            }
            else {
                onboardData = await OnboardDoctor.create({
                    firstName,
                    lastName,
                    specialization: specializations,
                    addressLine1: address1,
                    addressLine2: address2,
                    city,
                    state,
                    country: nation,
                    pincode,
                    email,
                    phoneNumber,
                    avgTicketSize,
                    status,
                    latitude,
                    longitude,
                    mapUrl,
                    imaNo,
                    hospitalName,
                    qualification
                });
            }
            if (onboardData) {
                res.render('doctor-onboard-basic-form', {
                    locals: {
                        successMessage: 'Thank you for registering, CherryPe team will get by to you.',
                        linkErrorMessage: '',
                        errorMessage: '',
                        hospitalList,
                        emailId: '',
                        mobileNumberValue: '',
                        firstName: '',
                        lastName: '',
                        specializations,
                        address1: '',
                        address2: '',
                        city: '',
                        state: '',
                        nation: '',
                        pincode: '',
                        avgTicketSize: '',
                        loginURL,
                        latitude: '',
                        longitude: '',
                        mapUrl: '',
                        imaNo: '',
                        hospitalName: '',
                        qualification: '',
                    },
                });
            } else {
                res.render('doctor-onboard-basic-form', {
                    locals: {
                        successMessage: '',
                        linkErrorMessage: '',
                        errorMessage:
                            'Error while registering your account, try again later',
                        hospitalList,
                        emailId: '',
                        mobileNumberValue: '',
                        firstName: '',
                        lastName: '',
                        specializations,
                        address1: '',
                        address2: '',
                        city: '',
                        state: '',
                        nation: '',
                        pincode: '',
                        avgTicketSize: '',
                        loginURL,
                        latitude: '',
                        longitude: '',
                        mapUrl: '',
                        imaNo: '',
                        hospitalName: '',
                        qualification: '',
                    },
                });
            }
        }
        else {
            const hospitals = await getHospitalList();
            const hospitalData = hospitals?.data?.data?.map((item: any) => ({
                name: item.name,
                id: item.id,
            }));
            const specializationList = SPECIALIZATIONS;
            res.render('doctor-onboard-basic-form', {
                locals: {
                    successMessage: '',
                    linkErrorMessage: '',
                    errorMessage:
                        'User already present with given Email Id.',
                    hospitalList: hospitalData,
                    emailId: '',
                    mobileNumberValue: '',
                    firstName: '',
                    lastName: '',
                    specializations: specializationList,
                    address1: '',
                    address2: '',
                    city: '',
                    state: '',
                    nation: '',
                    pincode: '',
                    avgTicketSize: '',
                    loginURL,
                    latitude: '',
                    longitude: '',
                    mapUrl: '',
                    imaNo: '',
                    hospitalName: '',
                    qualification: '',
                },
            });
        }
    } catch (ex) {
        next(ex);
    }
};

export const handleGetOnboardData = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const pageSize = Number(req.query.pageSize) || 10;
        const pageNumber = Number(req.query.pageNumber) || 1;
        const onBoardList = await getOnboardDoctorList(pageSize, pageNumber);
        /* eslint-disable no-await-in-loop */
        for (let i = 0; i < onBoardList.rows.length; i++) {
            const { hospitalId } = onBoardList.rows[i];
            let hospital;
            if (hospitalId != null) {
                hospital = await getHospitalById(hospitalId, req.headers.authorization!);
            }
            if (onBoardList.rows[i].hospitalId != null && hospital?.data?.data?.name != null && onBoardList.rows[i].hospitalId) {
                onBoardList.rows[i].hospital = hospital?.data?.data?.name;
            }
        }
        const pagination = {
            pageSize,
            pageNumber,
            total: onBoardList?.count
        }
        res.status(200).json({ data: onBoardList?.rows, pagination });
    } catch (ex) {
        next(ex);
    }
}

export const handleDoctorOnboardAdvanceFormRender = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const loginURL = DOCTOR_PORTAL_URL;
        res.render('doctor-onboard-advance-form', {
            locals: {
                successMessage: '',
                linkErrorMessage: '',
                errorMessage: '',
                accountNumber: '',
                registrationNumber: '',
                shopAct: '',
                panCard: '',
                ifscCode: '',
                loginURL,
                upiId: '',
            }
        });
    }
    catch (ex) {
        next(ex);
    }
}

export const handleDoctorOnboardAdvanceFormSubmit = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { ifscCode, panCard, shopAct, registrationNumber, accountNumber, upiId } = req.body;
        const { token } = req.params;
        const loginURL = DOCTOR_PORTAL_URL;
        const secret: JWT.Secret = String(ONBOARD_DOCTOR_ACCESS_TOKEN);
        const options: JWT.SignOptions = {
            algorithm: 'HS256',
            expiresIn: ONBOARD_DOCTOR_EXPIRY_SECONDS,
            issuer: JWT_ISSUER,
        };
        JWT.verify(token, secret, options, async (err: any, decoded: any) => {
            try {
                if (err || !decoded || !decoded.id) {
                    const linkErrorMessage = err?.message === 'jwt expired' ? 'New customer account setup link has been expired.' : 'Invalid new customer account setup link.';
                    res.render('doctor-onboard-advance-form', {
                        locals: {
                            successMessage: '',
                            linkErrorMessage,
                            errorMessage: '',
                            accountNumber: '',
                            registrationNumber: '',
                            shopAct: '',
                            panCard: '',
                            ifscCode: '',
                            loginURL,
                            upiId: '',
                        }
                    });
                }
                else {
                    const uploadResponse = await onboardUploadFile(req);
                    if (uploadResponse) {
                        await OnboardDoctor.update(
                            {
                                ifsc: ifscCode,
                                panCard,
                                shopActNumber: shopAct,
                                registrationNumber,
                                accountNumber,
                                accountNumberFilePath: uploadResponse?.accountFilePath,
                                ifscFilePath: uploadResponse?.ifscFilePath,
                                panCardFilePath: uploadResponse?.panCardFilePath,
                                registrationDetailFilePath: uploadResponse?.registrationFilePath,
                                shopActFilePath: uploadResponse?.shopActFilePath,
                                status: ONBOARD_PENDING,
                                upiId,
                            },
                            {
                                where: {
                                    id: decoded.id
                                },
                            }
                        );
                    }
                    res.render('doctor-onboard-advance-form', {
                        locals: {
                            successMessage: 'Thank you for providing additional info CherryPe.',
                            linkErrorMessage: '',
                            errorMessage: '',
                            accountNumber: '',
                            registrationNumber: '',
                            shopAct: '',
                            panCard: '',
                            ifscCode: '',
                            loginURL,
                            upiId: '',
                        }
                    });
                }
            } catch (ex) {
                next(ex);
            }
        })
    }
    catch (ex) {
        next(ex);
    }
}

export const handleAdvanceFormSendEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const message = await sendOnboardAdvanceFormViaEmail(id);
        res.status(200).json({ message });
    } catch (ex) {
        next(ex);
    }
}
export const handleGetOnboardDetailsById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const onboardResponse = await getDoctorOnboardDetailsById(id);
        const onboard = JSON.parse(JSON.stringify(onboardResponse));
        if (onboardResponse.hospitalId) {
            const hospitals = await getHospitalById(onboardResponse.hospitalId, req.headers.authorization!);
            const hospitalName = hospitals?.data?.data?.name;
            onboard.hospitalName = hospitalName;
        }
        res.status(200).json({ data: onboard });
    }
    catch (ex) {
        next(ex);
    }
}

export const handleConfirmDoctor = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { pgKeyId, pgKeySecrete, pgAccountId, id, hospitalId } = req.body;
        const message = await OnboardConfirmDoctor(pgKeyId, pgKeySecrete, pgAccountId, id, hospitalId);
        if (message) {
            res.status(200).json({ message: "Password setup link mailed to user" });
        }
        else {
            res.status(500).json({ message: "User available with same Email or Phone number" });
        }
    }
    catch (ex) {
        next(ex);
    }
}

export const handleSetPasswordRender = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const loginURL = DOCTOR_PORTAL_URL;
        res.render('account-setup-form', {
            locals: {
                successMessage: '',
                linkErrorMessage: '',
                errorMessage: '',
                password: '',
                rePassword: '',
                loginURL
            },
        });
    }
    catch (ex) {
        next(ex);
    }
}

export const handleSubmitSetPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { password, rePassword } = req.body;
        const { token } = req.params;
        const loginURL = DOCTOR_PORTAL_URL;
        let hashedPassword = '';
        const secret: JWT.Secret = String(ONBOARD_DOCTOR_PASSWORD_ACCESS_TOKEN);
        const options: JWT.SignOptions = {
            algorithm: 'HS256',
            expiresIn: ONBOARD_DOCTOR_PASSWORD_EXPIRY_SECONDS,
            issuer: JWT_ISSUER,
        };
        if (!token) {
            res.render('account-setup-form', {
                locals: {
                    successMessage: '',
                    linkErrorMessage: 'Invalid password reset link.',
                    errorMessage: '',
                    password: '',
                    rePassword: '',
                    loginURL
                },
            });
        }
        JWT.verify(token, secret, options, async (err: any, decoded: any) => {
            try {
                if (err || !decoded || !decoded.id) {
                    const linkErrorMessage = err?.message === 'jwt expired' ? 'Doctor onboard link setup link has been expired.' : 'Invalid doctor onboard link setup link.';
                    res.render('account-setup-form', {
                        locals: {
                            successMessage: '',
                            linkErrorMessage,
                            errorMessage: '',
                            password: '',
                            rePassword: '',
                            loginURL
                        },
                    });
                }
                else {
                    const onboardDetailsResponse = await getDoctorOnboardDetailsById(decoded.id);
                    const user = await User.findOne({ where: { id: decoded.id } });
                    const phoneNumber = onboardDetailsResponse ? onboardDetailsResponse?.phoneNumber : user.phoneNumber;
                    if (password !== rePassword) {
                        res.render('account-setup-form', {
                            locals: {
                                successMessage: '',
                                linkErrorMessage: '',
                                errorMessage: 'Password do not match.',
                                password: '',
                                rePassword: '',
                                loginURL
                            },
                        });
                    }
                    else {
                        hashedPassword = password ? await getPasswordHash(password) : '';
                        const userResponse = await User.update(
                            {
                                password: hashedPassword,
                            },
                            {
                                where: {
                                    phoneNumber
                                },
                            }
                        );
                        if (userResponse) {
                            res.render('account-setup-form', {
                                locals: {
                                    successMessage: 'Password set successfully. You can login now.',
                                    linkErrorMessage: '',
                                    errorMessage: '',
                                    password: '',
                                    rePassword: '',
                                    loginURL
                                }
                            });
                        }
                    }

                }
            } catch (ex) {
                next(ex);
            }
        })

    } catch (ex) {
        next(ex);
    }
}