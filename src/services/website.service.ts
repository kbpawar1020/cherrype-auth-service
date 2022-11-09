import db from '../models';
import { sendMail } from '../shared/utils/email';

const Enquiry: any = db.enquiry;
const Subscribe: any = db.subscribe;
const User: any = db.user;

export const createUserEnquiry = async (body: any) => {
    const { name, email, phoneNumber, subject, message } = body;
    return await Enquiry.create({
        name,
        email,
        phoneNumber,
        subject,
        message
    });
}

export const createSubscribe = async (email: any) => {
    await Subscribe.create({
        email,
        isSubscribe: true,
    });

    const mailBodyHTML = `
    Hi, <br/>
      Please Confirm Subscription.
      <br/>
      <b>
    Thanks and Regards,<br/>
    The Cherry Pe Team
    </b>
  `;
    let message;
    const isMailSent = await sendMail(email, "CherryPe | Registration", mailBodyHTML, '');
    if (isMailSent) {
        message = 'Email send successfully';
    }
    else {
        message = 'Error occured to send mail.';
    }
    return message;
}