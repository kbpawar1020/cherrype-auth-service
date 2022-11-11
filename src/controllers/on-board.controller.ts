import JWT from 'jsonwebtoken';
import { NextFunction, Request, Response } from 'express';
import { getHospitalById, getHospitalList } from '../services/booking-service.service';
import { SPECIALIZATIONS } from '../shared/constants/common-constants';
import db from '../models';
import { getOnboardDetailsById, getOnboardDoctorList, sendAdvanceFormViaEmail } from '../services/on-board.service';
import { JWT_ISSUER, ONBOARD_DOCTOR_ACCESS_TOKEN, ONBOARD_DOCTOR_EXPIRY_SECONDS } from '../config/env.config';
import { onboardUploadFile } from './uploadImage.controller';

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
                accountFile: []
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
        console.log('here------------>')
        const { ifscCode, panCard, shopAct, registrationNumber, accountNumber, accountFile, ifscFile, registrationFile, panCardFile, shopActFile } = req.body;
        // const {accountFile, ifscFile, registrationFile, panCardFile, shopActFile} = req;
        console.log("req.file", req.file);
        const { token } = req.params;
        const secret: JWT.Secret = String(ONBOARD_DOCTOR_ACCESS_TOKEN);
        const options: JWT.SignOptions = {
            algorithm: 'HS256',
            expiresIn: ONBOARD_DOCTOR_EXPIRY_SECONDS,
            issuer: JWT_ISSUER,
        };
        JWT.verify(token, secret, options, async (err: any, decoded: any) => {
            console.log("decoded", decoded);
            try {
                if (err || !decoded || !decoded.id) {
                    // const linkErrorMessage = err?.message === 'jwt expired' ? 'New customer account setup link has been expired.' : 'Invalid new customer account setup link.';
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
                else {
                    console.log("req.files==>", req?.files);
                    console.log("req.body", req.body)
                    const uploadResponse = onboardUploadFile(req, res, next);
                    console.log("uploadResponse", uploadResponse);

                    await OnboardDoctorModel.update(
                        {
                            ifsc: ifscCode,
                            panCard,
                            shopActNumber: shopAct,
                            registrationNumber,
                            accountNumber,
                            accountFile,
                            ifscFile,
                            registrationFile,
                            panCardFile,
                            shopActFile
                        },
                        {
                            where: {
                                id: decoded.id
                            },
                        }
                    );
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
