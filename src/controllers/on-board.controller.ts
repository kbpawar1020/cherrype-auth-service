import { NextFunction, Request, Response } from 'express';
import JWT from 'jsonwebtoken';
import { getHospitalById, getHospitalList } from '../services/booking-service.service';
import { SPECIALIZATIONS } from '../shared/constants/common-constants';
import db from '../models';
import { getOnboardDetailsById, getOnboardDoctorList, sendAdvanceFormViaEmail } from '../services/on-board.service';
import { BOOKING_SERVICE_URL, JWT_ISSUER, JWT_SECRET_FOR_ACCESS_TOKEN, JWT_SECRET_FOR_PASSWORD_RESET_TOKEN, JWT_SECRET_FOR_REFRESH_TOKEN } from '../config/env.config';
import { verifyRefreshToken } from '../shared/utils/auth-utils';

const OnboardDoctorModel: any = db.onboardDoctor;
export const handleDoctorOnboardBasicFormRender = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const hospitals = await getHospitalList();
        const hospitalNames = hospitals?.data?.data?.map((item: any) => ({
            name: item.name,
            id: item.id,
        }));
        const specializations = SPECIALIZATIONS;
        res.render('doctor-onboard-basic-form', {
            locals: {
                successMessage: '',
                linkErrorMessage: '',
                errorMessage: '',
                hospitalNames,
                emailId: '',
                mobileNumberValue: '',
                firstName: '',
                lastName: '',
                specializations,
                address1: '',
                address2: '',
                city: '',
                state: '',
                country: '',
                pincode: '',
                avgTicketSize: '',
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
        hospitalNames,
        specializations,
        address1,
        address2,
        city,
        country,
        pincode,
    } = req.body;
    const email = req.body.emailId;
    const phoneNumber = req.body.mobileNumber;
    const state = req.body.state[1];
    try {
        const user = await OnboardDoctorModel.findOne({
            where: { phoneNumber },
        });
        if (!user) {
            const onboardData = await OnboardDoctorModel.create({
                firstName,
                lastName,
                hospitalId: hospitalNames,
                specializations,
                address1,
                address2,
                city,
                state,
                country,
                pincode,
                email,
                phoneNumber,
            });
            if (onboardData) {
                res.render('doctor-onboard-basic-form', {
                    locals: {
                        successMessage: 'Form Submitted Successfully.',
                        linkErrorMessage: '',
                        errorMessage: '',
                        hospitalNames,
                        emailId: '',
                        mobileNumberValue: '',
                        firstName: '',
                        lastName: '',
                        specializations,
                        address1: '',
                        address2: '',
                        city: '',
                        state: '',
                        country: '',
                        pincode: '',
                        avgTicketSize: '',
                    },
                });
            } else {
                res.render('doctor-onboard-basic-form', {
                    locals: {
                        successMessage: '',
                        linkErrorMessage: '',
                        errorMessage:
                            'Error while registering your account, try again later',
                        hospitalNames,
                        emailId: '',
                        mobileNumberValue: '',
                        firstName: '',
                        lastName: '',
                        specializations,
                        address1: '',
                        address2: '',
                        city: '',
                        state: '',
                        country: '',
                        pincode: '',
                        avgTicketSize: '',
                    },
                });
            }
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
        res.status(200).json(onBoardList);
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
        res.render('doctor-onboard-advance-form', {
            locals: {
                successMessage: '',
                linkErrorMessage: '',
                errorMessage: '',
                newUserAccountSuccessMessage: '',
                accountNumber: '',
                registrationNumber: '',
                shopAct: '',
                panCard: '',
                ifscCode: '',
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
        // const { ifscCode, panCard, shopAct, registrationNumber, accountNumber } = req.body;
        console.log("req.body", req.body);
        const { token } = req.params;
        console.log("token", token);
        const secret: JWT.Secret = String(JWT_SECRET_FOR_ACCESS_TOKEN);
        const options: JWT.VerifyOptions = {
            algorithms: ['HS256'],
            issuer: JWT_ISSUER,
            audience: BOOKING_SERVICE_URL
        }

        // const privateKey: Secret = String(JWT_SECRET_FOR_REFRESH_TOKEN);
        const verified = await verifyRefreshToken(token)
        // const verified = JWT.verify(token, privateKey);
        console.log("verified", verified);
        // JWT.verify(token, secret, options, async (err: any, decoded: any) => {

        if (verified) {
            try {
                console.log("verified", verified);
                // console.log("err", err);

                res.render('doctor-onboard-advance-form', {
                    locals: {
                        successMessage: '',
                        linkErrorMessage: '',
                        errorMessage: '',
                        newUserAccountSuccessMessage: '',
                        accountNumber: '',
                        registrationNumber: '',
                        shopAct: '',
                        panCard: '',
                        ifscCode: '',
                    }
                });

            } catch (ex) {
                next(ex);
            }
        }
        // })
    }
    catch (ex) {
        next(ex);
    }
}

export const handleAdvanceFormSendEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const message = await sendAdvanceFormViaEmail(id);
        res.status(200).json({ message });
    } catch (ex) {
        next(ex);
    }
}
export const handleGetOnboardDetailsById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const onboardResponse = await getOnboardDetailsById(id);
        const hospitals = await getHospitalById(onboardResponse.hospitalId, req.headers.authorization!);
        const hospitalName = hospitals?.data?.data?.name;
        const onboard = JSON.parse(JSON.stringify(onboardResponse));
        onboard.hospitalName = hospitalName;
        res.status(200).json({ data: onboard });
    }
    catch (ex) {
        next(ex);
    }
}
