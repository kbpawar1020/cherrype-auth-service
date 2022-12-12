import { isDevelopment } from "../shared/utils/env-utils";

const axios = require('axios');
/* eslint-disable consistent-return */
export const sendAuthInitOTPSMS = async (phoneNumber: string, otp: string) => {
    const isDev = isDevelopment();
    if (!isDev) {
        console.log("Inside Sent OTP with OTP:-",otp); 
        const message = `Your OTP for registration is ${otp}. Do not share with anyone`;
        const config = {
            method: 'get',
            url: `${process.env.SMS_OTP}/index?key=${process.env.SMS_KEY}&campaign=${process.env.CAMPAIGN}&routeid=${process.env.ROUTE_ID}&type=${process.env.MSG_TYPE}&contacts=${phoneNumber}&senderid=${process.env.SENDER_ID}&msg=${message}&tlv={`,
        };
        return await axios(config);
    }
    console.log("Outside without Sent OTP");
};
