import JWT from 'jsonwebtoken';
import { JWT_ISSUER, ONBOARD_DOCTOR_ACCESS_TOKEN, ONBOARD_DOCTOR_EXPIRY_SECONDS, ONBOARD_DOCTOR_PASSWORD_ACCESS_TOKEN, ONBOARD_DOCTOR_PASSWORD_EXPIRY_SECONDS } from '../config/env.config';
import db from '../models';
import { sendMail } from '../shared/utils/email';
import { getAccountSetupEmailBody } from '../shared/email-templates/email-template';
import { createUser } from './user.service';
import { DOCTOR, ONBOARDED, PENDING, STAFF } from '../shared/constants/common-constants';
import { getRoleByName } from './role.service';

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

export const sendOnboardAdvanceFormViaEmail = async (id: string) => {
    const onboardedResponse = await OnboardDoctorModel.findOne({
        where: {
            id,
            deleted: false
        }
    })
    const emailId = onboardedResponse.email;
    const { firstName } = onboardedResponse;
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
    const advanceFormLink = `${domain}/onboard/doctor/advance/${token}`;
    const headerMessage = `You recently Submitted Request to join CherryPe. Kindly click on the link given below to fill the details for the next process of Onboarding.`

    const isMailSent = await sendMail(emailId, "CherryPe | Registration", getAccountSetupEmailBody(firstName, advanceFormLink, headerMessage), '');
    if (isMailSent) {
        message = 'Email sent';
        await OnboardDoctorModel.update(
            {
                status: PENDING
            },
            {
                where: { id }
            }
        )
    }
    else {
        message = 'Error occured to send mail.';
    }
    return message;
}

export const getDoctorOnboardDetailsById = async (id: any) =>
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

export const OnboardConfirmDoctor = async (pgKeyId: string, pgKeySecrete: string, pgAccountId: string, id: string) => {
    let message;
    const onboardResponse = await getDoctorOnboardDetailsById(id);
    const role = await getRoleByName(DOCTOR);
    const onboard = JSON.parse(JSON.stringify(onboardResponse));
    const onboardPayload = {
        ...onboard,
        pgKeyId, pgKeySecrete, pgAccountId, active: true, roleId: role.id, typeOfUser: STAFF,
        gender: '', profilePicture: '',
        dob: '', maritalStatus: '',
        emergencyContact: '',
        middle: '', password: '', pinCode: 0, bloodGroup: '', height: '', weight: '', yearsOfExperience: '', imaNo: '',
        consultationFee: 0.0, followUpFee: 0.0, panNumber: '', aadharNumber: '', about: ' ',
    }
    const createUserResponse = await createUser(onboardPayload);
    if (createUserResponse) {
        const domain = JWT_ISSUER;
        const email = onboardResponse?.email;
        const firstName = onboardResponse?.firstName;
        const payload = {
            id: onboardResponse.id
        }
        const secret = String(ONBOARD_DOCTOR_PASSWORD_ACCESS_TOKEN);
        const options: JWT.SignOptions = {
            algorithm: 'HS256',
            expiresIn: ONBOARD_DOCTOR_PASSWORD_EXPIRY_SECONDS,
            issuer: JWT_ISSUER,
        };
        const token = JWT.sign(payload, secret, options);
        const advanceFormLink = `${domain}/onboard/doctor/setup-account/${token}`;
        const headerMessage = 'Last step of Onboarding Process. Please SetUp Password.';
        const isMailSent = await sendMail(email, "CherryPe | Setup Account", getAccountSetupEmailBody(firstName, advanceFormLink, headerMessage), '');
        if (isMailSent) {
            message = 'Email sent';
            await OnboardDoctorModel.update(
                {
                    status: ONBOARDED
                },
                {
                    where: {
                        id
                    }
                })
        }
        else {
            message = 'Error occured to send mail.';
        }
    }
    return message;
}