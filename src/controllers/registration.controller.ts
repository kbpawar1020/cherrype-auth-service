import { NextFunction, Request, Response } from 'express';
import JWT from 'jsonwebtoken';
import { JWT_ISSUER, JWT_SECRET_FOR_REFRESH_TOKEN } from '../config/env.config';
import { getHospitalList } from '../services/booking-service.service';
import { SPECIALIZATION } from '../shared/constants/common-constants';
import { BASE_URL } from '../shared/constants/url';

const es6Renderer = require('express-es6-template-engine');

export const handleRegisterNewUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const hospitals = await getHospitalList();
        const hospitalNames = hospitals?.data?.data?.map((item: any) => item.name);
        let specializations = SPECIALIZATION;
        res.render('user-registration-form', {
            locals: {
                newUserAccountSuccessMessage: 'Form Submitted Successfully',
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

// export const handlePerformRegistration = async (
//     req: Request,
//     res: Response,
//     next: NextFunction
// ) => {
//     try {
//         const { code } = req.params;

//         const secret: JWT.Secret = String(JWT_SECRET_FOR_REFRESH_TOKEN);
//         const options: JWT.VerifyOptions = {
//             algorithms: ['HS256'],
//             issuer: JWT_ISSUER,
//             audience: BASE_URL
//         }
//         JWT.verify(code, secret, options, async function (err: any, decoded: any) {
//             console.log("Entered in POST CALL!!!                        ")
//         });
//     }
//     catch (ex) {
//         next(ex);
//     }
// }