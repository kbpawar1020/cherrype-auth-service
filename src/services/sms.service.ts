import { isDevelopment } from '../shared/utils/env-utils';

const axios = require('axios');

/* eslint-disable consistent-return */
export const sendAuthInitOTPSMS = async (phoneNumber: string, otp: string) => {
    const isDev = isDevelopment();
    if (!isDev) {
        const message = `${otp}, is the OTP for your CherryPe app. Valid for 1 min. Please do not share with anyone`;
        const config = {
            method: 'get',
            url: `${process.env.SMS_OTP}/index?key=${process.env.SMS_KEY}&campaign=${process.env.CAMPAIGN}&routeid=${process.env.ROUTE_ID}&type=${process.env.MSG_TYPE}&contacts=${phoneNumber}&senderid=${process.env.SENDER_ID}&msg=${message}`,
        };
        return await axios(config);
    }
};
