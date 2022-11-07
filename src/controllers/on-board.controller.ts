import JWT from 'jsonwebtoken';
import { NextFunction, Request, Response } from 'express';
import { getHospitalList } from '../services/booking-service.service';
import { SPECIALIZATION } from '../shared/constants/common-constants';
import db from '../models';

const OnBoardDoctorModel: any = db.onBoardDoctor;
export const handleRegisterNewUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const hospitals = await getHospitalList();
        console.log("hospitals", hospitals?.data?.data);
        const hospitalNames = hospitals?.data?.data?.map((item: any) => ({ name: item.name, id: item.id }));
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
                specializations,
                address1: '',
                address2: '',
                city: '',
                state: '',
                country: '',
                pincode: '',
                avgTicketSize: ''
            }
        });
    }
    catch (ex) {
        next(ex);
    }
}

export const handlePerformOnboardDoctorRegistrationForm = async (req: Request, res: Response, next: NextFunction) => {
    const { firstName, lastName, hospitalNames, specializations, address1, address2, city, country, pincode } = req.body;
    const email = req.body.emailId;
    const phoneNumber = req.body.mobileNumber;
    const state = req.body.state[1];
    try {
        const user = await OnBoardDoctorModel.findOne({
            where: { phoneNumber }
        });
        if (!user) {
            const onBoardDetails = await OnBoardDoctorModel.create({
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
                phoneNumber
            })
            return onBoardDetails;
        }
    }
    catch (ex) {
        next(ex);
    }
}