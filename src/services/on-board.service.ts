import JWT from 'jsonwebtoken';
import { JWT_ISSUER, ONBOARD_DOCTOR_ACCESS_TOKEN, ONBOARD_DOCTOR_EXPIRY_SECONDS } from '../config/env.config';
import db from '../models';
import { sendMail } from '../shared/utils/email';

const OnboardDoctorModel: any = db.onboardDoctor;

export const getOnboardDoctorList = async (
    pageSize: number,
    pageNumber: number
) => {
    const offset = (pageNumber - 1) * pageSize;
    const onBoardList = await OnboardDoctorModel.findAndCountAll({
        order: [['createdAt', 'DESC']],
        where: {
            deleted: false,
        },
        offset,
        limit: pageSize,
    });
    return onBoardList;
}

export const sendAdvanceFormViaEmail = async (id: any) => {

    const onboardedResponse = await OnboardDoctorModel.findOne({
        where: {
            id,
            deleted: false
        }
    })
    const emailId = onboardedResponse.email;
    const { firstName } = onboardedResponse;
    const { lastName } = onboardedResponse;
    let message;

    const domain = JWT_ISSUER;
    const payload = {
        id
    }
    const secret = String(ONBOARD_DOCTOR_ACCESS_TOKEN);
    const options: JWT.SignOptions = {
        algorithm: 'HS256',
        expiresIn: ONBOARD_DOCTOR_EXPIRY_SECONDS,
        issuer: JWT_ISSUER,
    };
    const token = JWT.sign(payload, secret, options);
    const advanceFormLink = `${domain}/v1/onboard/doctor/advance/${token}`;
    const mailBodyHTML = `
                      Hi ,${firstName} ${lastName}<br/>
                        Please fill this form ${advanceFormLink}.
                        <br/>
                        <b>
                      Thanks and Regards,<br/>
                      The Cherry Pe Team
                      </b>
                    `;

    const isMailSent = await sendMail(emailId, "CherryPe | Registration", mailBodyHTML, '');
    if (isMailSent) {
        console.log("Mail send successfully.");
        message = 'Email sent';
    }
    else {
        message = 'Error occured to send mail.';
    }
    return message;
}

export const getOnboardDetailsById = async (id: any) =>
    await OnboardDoctorModel.findOne({
        where: {
            id
        }
    })

export const uploadImage = async (
    profilePicture: string,
    userId: any) => {
    const res = await OnboardDoctorModel.update(
        {
            profilePicture,
        },
        {
            where: {
                userId,
            },
        }
    );
    return res;
};