import { NextFunction, Request, Response } from 'express';
import { getHospitalList } from '../services/booking-service.service';
import { SPECIALIZATION } from '../shared/constants/common-constants';
// const es6Renderer = require('express-es6-template-engine');

export const handleRegisterNewUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const hospitals = await getHospitalList();
        const hospitalNames = hospitals?.data?.data?.map((item: any) => item.name);
        const specializations = SPECIALIZATION;
        res.render('user-registration-form', {
            locals: {
                newUserAccountSuccessMessage: '',
                linkErrorMessage: '',
                errorMessage: '',
                hospitalNames,
                emailId: '',
                mobileNumberValue: '',
                firstName: '',
                lastName: '',
                specializations
            }
        });
    }
    catch (ex) {
        next(ex);
    }
}

export const handlePerformOnboardDoctorRegistrationForm = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const hospitals = await getHospitalList();
        const hospitalNames = hospitals?.data?.data?.map((item: any) => item.name);
        const specializations = SPECIALIZATION;
        res.render('user-registration-form', {
            locals: {
                newUserAccountSuccessMessage: 'Registration Request ',
                linkErrorMessage: '',
                errorMessage: '',
                hospitalNames,
                emailId: '',
                mobileNumberValue: '',
                firstName: '',
                lastName: '',
                specializations
            }
        });
    }
    catch (ex) {
        next(ex);
    }
}