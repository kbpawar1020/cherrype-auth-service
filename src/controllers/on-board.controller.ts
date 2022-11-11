import { NextFunction, Request, Response } from 'express';
import { getHospitalById, getHospitalList } from '../services/booking-service.service';
import { SPECIALIZATIONS } from '../shared/constants/common-constants';
import db from '../models';
import { getOnboardDetailsById, getOnboardDoctorList } from '../services/on-board.service';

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
        res.status(200).json({ onBoardList });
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
