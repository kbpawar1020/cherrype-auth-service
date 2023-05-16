import JWT from 'jsonwebtoken';
import { JWT_ISSUER, ONBOARD_DOCTOR_ACCESS_TOKEN, ONBOARD_DOCTOR_EXPIRY_SECONDS } from '../config/env.config';
import db from '../models';
import { sendMail } from '../shared/utils/email';
import { getAccountSetupEmailBody } from '../shared/email-templates/email-template';
import { checkEmailAndPhoneNumberExits, createUser } from './user.service';
import { DOCTOR, ONBOARDED, PENDING, QR_TYPES, STAFF } from '../shared/constants/common-constants';
import { getRoleByName } from './role.service';
import { addQuickResponseCode, generateQR } from './quick-response-code.service';
import { uploadQuickResponseCodeToS3 } from './aws.service';

const OnboardDoctor: any = db.onboardDoctor;

export const getOnboardDoctorList = async (
    pageSize: number,
    pageNumber: number
) => {
    const offset = (pageNumber - 1) * pageSize;
    const onBoardList = await OnboardDoctor.findAndCountAll({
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
    const onboardedResponse = await OnboardDoctor.findOne({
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
        await OnboardDoctor.update(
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
    await OnboardDoctor.findOne({
        where: {
            id
        }
    })

export const uploadImage = async (
    profilePicture: string,
    userId: any) => {
    const res = await OnboardDoctor.update(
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

export const OnboardConfirmDoctor = async (pgKeyId: string, pgKeySecrete: string, pgAccountId: string, id: string, hospitalId: string) => {
    await OnboardDoctor.update(
        {
            hospitalId,
        },
        {
            where: { id }
        }
    );
    const onboardResponse = await getDoctorOnboardDetailsById(id);
    const role = await getRoleByName(DOCTOR);
    const onboard = JSON.parse(JSON.stringify(onboardResponse));
    const onboardPayload = {
        ...onboard,
        pgKeyId, pgKeySecrete, pgAccountId, active: true, roleId: role.id, typeOfUser: STAFF,
        gender: '', profilePicture: '',
        dob: '', maritalStatus: '',
        emergencyContact: '',
        middle: '', password: '', bloodGroup: '', height: '', weight: '', yearsOfExperience: '',
        consultationFee: 0.0, followUpFee: 0.0, pinCode: onboard?.pincode, panNumber: onboard?.panCard, aadharNumber: '', about: '',
    }
    const isEmailOrPhoneExistInUser = await checkEmailAndPhoneNumberExits(onboardPayload?.typeOfUser, onboardPayload?.email, onboardPayload?.phoneNumber);
    if (!isEmailOrPhoneExistInUser?.status) {
        const doctorData = await createUser(onboardPayload);
        const doctorId = doctorData?.data?.dataValues?.id;
        const doctorUpiId = doctorData.doctor?.dataValues?.upiId
        const doctorfirstName = doctorData?.data?.dataValues?.firstName
        const doctorLastName = doctorData?.data?.dataValues?.lastName
        const doctorName = `${doctorfirstName} ${doctorLastName}`
        const currency = 'INR';

        const qrCodeBuffer = await generateQR(doctorUpiId, doctorName, currency, doctorId);
        if (qrCodeBuffer) {
            const s3UploadResponse = await uploadQuickResponseCodeToS3(
                `QR-${doctorId}`,
                qrCodeBuffer
            );
            if (s3UploadResponse?.Location) {
                await addQuickResponseCode(
                    s3UploadResponse.key,
                    doctorId,
                    QR_TYPES.DOCTOR
                );
            }
        }

        await OnboardDoctor.update(
            {
                status: ONBOARDED
            },
            {
                where: { id }
            }
        )
        return true;
    }
    return false;
}

export const checkEmailExistInOnboarding = async (email: string) => {
    const user = await OnboardDoctor.findOne({
        where: {
            email
        }
    })
    if (user) {
        return true
    }
    return false;
}