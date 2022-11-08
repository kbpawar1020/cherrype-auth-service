import db from '../models';
import { sendMail } from '../shared/utils/email';

const OnboardDoctorModel: any = db.onboardDoctor;

export const getOnboardDoctorList = async (pageSize: number,
    pageNumber: number) => {
    const offset = (pageNumber - 1) * pageSize;
    const onBoardList = await OnboardDoctorModel.findAll({
        order: [['createdAt', 'DESC']],
        where: {
            deleted: false
        },
        offset,
        limit: pageSize,
    });
    return onBoardList;
}

export const sendAdvanceFormViaEmail = async () => {
    const emailId = 'chavanvaibhav17@gmail.com';
    let message;
    const mailBodyHTML = `
                      Hi ,<br/>
                        This is Link to Form 2.
                        <br/>
                        <b>
                      Thanks and Regards,<br/>
                      The Cherry Pe Team
                      </b>
                    `;

    const isMailSent = await sendMail(emailId, "CherryPe | Registration", mailBodyHTML, '');
    if (isMailSent) {
        console.log("Main send successfully.");
        message = 'Email sent';
    }
    else {
        message = 'Error occured to send mail.';
    }
    return message;
}