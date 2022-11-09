import { JWT_ISSUER } from '../config/env.config';
import db from '../models';
import { generateAccessToken } from '../shared/utils/auth-utils';
import { sendMail } from '../shared/utils/email';

const OnboardDoctorModel: any = db.onboardDoctor;

export const getOnboardDoctorList = async (pageSize: number,
    pageNumber: number) => {
    const offset = (pageNumber - 1) * pageSize;
    const onBoardList = await OnboardDoctorModel.findAndCountAll({
        order: [['createdAt', 'DESC']],
        where: {
            deleted: false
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
    const token = generateAccessToken({ id });


    // const token1 = JWT.sign(payload, secret, options);
    console.log("token", token);
    const advanceFormLink = `${domain}/v1/onboard/doctor/advance/${token}`;
    // const precompiled = es6Renderer();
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
