import JWT from 'jsonwebtoken';
import { Op, WhereOptions } from 'sequelize';
import { NextFunction } from 'express';
import db from '../models';
import {
    decryptData,
    encryptData,
    getPasswordHash,
} from '../shared/utils/auth-utils';
import {
    STAFF,
    PATIENT,
    DOCTOR,
    ADMIN,
} from '../shared/constants/common-constants';
import { getRoleByName } from './role.service';
import { JWT_ISSUER, ONBOARD_DOCTOR_PASSWORD_ACCESS_TOKEN, ONBOARD_DOCTOR_PASSWORD_EXPIRY_SECONDS } from '../config/env.config';
import { getAccountSetupEmailBody } from '../shared/email-templates/email-template';
import { sendMail } from '../shared/utils/email';

const User: any = db.user;
const UserDetail: any = db.userDetail;
const Patient: any = db.patient;
const Staff: any = db.staff;
const Doctor: any = db.doctor;
const Permission: any = db.permission;
const RolePermission: any = db.rolePermission;
const DoctorHospital: any = db.doctorHospital;

export const sendPasswordSetupEmail = async (id: string, email: string, firstName: string) => {
    const payload = {
        id
    }
    let message;
    const domain = JWT_ISSUER;
    const secret = String(ONBOARD_DOCTOR_PASSWORD_ACCESS_TOKEN);
    const options: JWT.SignOptions = {
        algorithm: 'HS256',
        expiresIn: ONBOARD_DOCTOR_PASSWORD_EXPIRY_SECONDS,
        issuer: JWT_ISSUER,
    };
    const token = JWT.sign(payload, secret, options);
    const advanceFormLink = `${domain}/onboard/doctor/setup-account/${token}`;
    const headerMessage = 'Set Up Password and login with your credentials.';
    const isMailSent = await sendMail(email, "CherryPe | Setup Account", getAccountSetupEmailBody(firstName, advanceFormLink, headerMessage), '');
    if (isMailSent) {
        message = 'Mail sent successfully.';
    }
    else {
        message = 'Error occured at sending mail.';
    }
    return message;
}
export const checkEmailAndPhoneNumberExits = async (typeOfUser: string, email: string, phoneNumber: string) => {
    let user;
    if (typeOfUser !== PATIENT) {
        user = await User.findOne({
            where: {
                email
            },
            raw: true
        })
    }
    else {
        user = await User.findOne({
            where: {
                phoneNumber
            },
            raw: true
        });
    }
    if (user) {
        return { user, status: true }
    }
    return { user, status: false };
}

export const createUser = async (body: any) => {
    const {
        firstName,
        middleName,
        lastName,
        phoneNumber,
        email,
        password,
        roleId,
        active,
        gender,
        profilePicture,
        addressLine1,
        addressLine2,
        city,
        pinCode,
        state,
        country,
        dob,
        maritalStatus,
        emergencyContact,
        bloodGroup,
        height,
        weight,
        specialization,
        yearsOfExperience,
        typeOfUser,
        imaNo,
        consultationFee,
        followUpFee,
        doctorId,
        pgKeyId,
        pgKeySecrete,
        pgAccountId,
        upiId,
        subMerchantId,
        panNumber,
        aadharNumber,
        about,
        userId,
        latitude,
        longitude,
        mapUrl,
        hospitalId,
        qualification
    } = body;
    let message;
    let patientData;
    let isKycCompleted;
    let data;
    let doctor;
    let doctorHospital;
    let hashedPassword = '';
    const status = true
    if (password) {
        hashedPassword = await getPasswordHash(password);
    }

    if (firstName && lastName && email && phoneNumber && panNumber && aadharNumber) {
        isKycCompleted = true
    } else {
        isKycCompleted = false
    }
    const encryptedPanNumber = panNumber ? await encryptData(panNumber) : '';
    const encryptedAadharNumber = aadharNumber ? await encryptData(aadharNumber) : '';
    if (!userId) {
        if (firstName && lastName && email && phoneNumber && panNumber && aadharNumber) {
            isKycCompleted = true
        } else {
            isKycCompleted = false
        }
        data = await User.create({
            firstName,
            middleName,
            lastName,
            phoneNumber,
            email,
            password: hashedPassword,
            roleId,
            typeOfUser,
            active: true,
            deleted: false,
        });
        await UserDetail.create({
            userId: data.id,
            gender,
            profilePicture,
            addressLine1,
            addressLine2,
            city,
            pinCode: Number(pinCode),
            state,
            country,
            dob,
            maritalStatus,
            emergencyContact,
            panNumber: encryptedPanNumber || '',
            aadharNumber: encryptedAadharNumber || '',
            isKycCompleted,
            deleted: false,
            latitude: latitude || 0.0,
            longitude: longitude || 0.0,
            mapUrl,
        });

        if (typeOfUser === PATIENT) {
            patientData = await Patient.create({
                userId: data.id,
                bloodGroup,
                height,
                weight,
                deleted: false,
            });
        }

        if (typeOfUser === STAFF) {
            await Staff.create({
                userId: data.id,
                specialization,
                yearsOfExperience,
                imaNo,
                doctorId,
                about,
                qualification,
                deleted: false,
            });
        }
        const role = await getRoleByName(DOCTOR);
        if (roleId === role.id) {
            doctor = await Doctor.create({
                userId: data.id,
                consultationFee,
                followUpFee,
                pgKeyId,
                pgKeySecrete,
                pgAccountId,
                upiId,
                subMerchantId,
                deleted: false,
            });
            doctorHospital = await DoctorHospital.create({
                doctorId: data.id,
                hospitalId,
                isPrimary: true,
            });
        }
        message = 'User added successfully';
        if (typeOfUser !== PATIENT) {
            await sendPasswordSetupEmail(data.id, data.email, data.firstName);
        }
    }
    if (userId) {
        data = await User.update(
            {
                firstName,
                middleName,
                lastName,
                phoneNumber,
                email,
                roleId,
                active,
            },
            {
                where: {
                    id: userId,
                },
            }
        );

        await UserDetail.update(
            {
                userId,
                gender,
                profilePicture,
                addressLine1,
                addressLine2,
                city,
                pinCode: Number(pinCode),
                state,
                country,
                dob,
                maritalStatus,
                emergencyContact,
                isKycCompleted,
                panNumber: encryptedPanNumber || '',
                aadharNumber: encryptedAadharNumber || '',
                latitude: latitude || 0.0,
                longitude: longitude || 0.0,
                mapUrl,
            },
            {
                where: {
                    userId,
                },
            }
        );

        if (typeOfUser === PATIENT) {
            patientData = await Patient.update(
                {
                    userId,
                    bloodGroup,
                    height,
                    weight,
                },
                {
                    where: {
                        userId,
                    },
                }
            );
        }
        if (typeOfUser === STAFF) {
            await Staff.update(
                {
                    userId,
                    specialization,
                    yearsOfExperience,
                    imaNo,
                    doctorId,
                    about,
                    qualification
                },
                {
                    where: {
                        userId,
                    },
                }
            );
        }
        const role = await getRoleByName(DOCTOR);
        if (roleId === role.id) {
            doctor = await Doctor.update(
                {
                    userId,
                    consultationFee,
                    followUpFee,
                    pgKeyId,
                    pgKeySecrete,
                    pgAccountId,
                    upiId,
                    subMerchantId
                },
                {
                    where: {
                        userId,
                    },
                }
            );
        }
        message = 'User Updated Successfully';
    }
    return { status, message, patientData, data, doctor, doctorHospital };
};

export const getAllUsers = async () =>
    await User.findAll({
        where: { deleted: false },
        include: [
            {
                model: UserDetail
            },
        ],
    });

export const getUser = async (filter: WhereOptions) =>
    await User.findOne({
        where: filter,
        deleted: false,
        include: [
            {
                model: Doctor,
            },
            {
                model: UserDetail,
            },
        ],
    });

export const getCurrentUserPermission = async (roleId: any) =>
    await RolePermission.findAll({
        deleted: false,
        where: {
            roleId,
        },
        include: [
            {
                model: Permission,
            },
        ],
    });

export const getUserDetails = async (filter: WhereOptions) => {
    let patientsDataResponse;
    let staffDataResponse;

    const userDataResponse = await User.findOne({
        where: filter,
        deleted: false,
        include: [
            {
                model: UserDetail,
            },
        ],
    });

    userDataResponse.userDetail.panNumber = userDataResponse.userDetail.panNumber
        ? await decryptData(userDataResponse.userDetail.panNumber)
        : '';
    userDataResponse.userDetail.aadharNumber = userDataResponse.userDetail.aadharNumber
        ? await decryptData(userDataResponse.userDetail.aadharNumber)
        : '';

    if (userDataResponse?.dataValues?.typeOfUser === 'STAFF') {
        staffDataResponse = await Staff.findOne({
            where: { userId: userDataResponse?.dataValues?.id },
            deleted: false,
        });
    } else {
        patientsDataResponse = await Patient.findOne({
            where: { userId: userDataResponse?.dataValues?.id },
            deleted: false,
        });
    }
    const dataResponse = {
        patientsDataResponse,
        staffDataResponse,
        userDataResponse,
    };
    return dataResponse;
};

export const getUserByEmailId = async (filter: WhereOptions) =>
    await User.scope('withPassword').findOne({ where: filter });

export const findOrCreateUser = async (filter: WhereOptions) =>
    await User.findOrCreate({ where: filter, deleted: false });

export const deleteUser = async (filter: any) => {
    await User.update(
        { deleted: true },
        {
            where: {
                id: filter.id,
            },
        }
    );
};

export const editUser = async (req: any, next: NextFunction) => {
    const loggedInUser = req?.user;
    const {
        firstName,
        middleName,
        lastName,
        email,
        gender,
        profilePicture,
        addressLine1,
        addressLine2,
        city,
        pinCode,
        state,
        country,
        maritalStatus,
        emergencyContact,
        height,
        weight,
        specialization,
        yearsOfExperience,
        panNumber,
        aadharNumber,
        latitude,
        longitude,
        mapUrl,
        qualification
    } = req.body;
    try {
        const encryptedPanNumber = panNumber ? await encryptData(panNumber) : '';
        const encryptedAadharNumber = aadharNumber ? await encryptData(aadharNumber) : '';
        let isKycCompleted;
        if (firstName && lastName && email && panNumber && aadharNumber) {
            isKycCompleted = true
        } else {
            isKycCompleted = false
        }
        if (loggedInUser) {
            await User.update(
                {
                    firstName,
                    middleName,
                    lastName,
                    email,
                },
                {
                    where: { id: loggedInUser },
                }
            );
            await UserDetail.update(
                {
                    gender,
                    profilePicture,
                    addressLine1,
                    addressLine2,
                    city,
                    pinCode: Number(pinCode),
                    state,
                    country,
                    maritalStatus,
                    emergencyContact,
                    panNumber: encryptedPanNumber || '',
                    aadharNumber: encryptedAadharNumber || '',
                    isKycCompleted,
                    latitude: latitude || 0.0,
                    longitude: longitude || 0.0,
                    mapUrl,
                },
                {
                    where: { userId: loggedInUser },
                }
            );
            await Patient.update(
                {
                    height,
                    weight,
                },
                {
                    where: { userId: loggedInUser },
                }
            );
            await Staff.update(
                {
                    specialization,
                    yearsOfExperience,
                    qualification
                },
                {
                    where: { userId: loggedInUser },
                }
            );
        }
    } catch (ex) {
        next(ex);
    }
};

export const getUserDetailsByUserIds = async (userIds: string[]) => {
    const data = await User.findAll({
        where: { id: { [Op.in]: userIds } },
        include: [
            {
                model: Staff,
            },
            {
                model: UserDetail,
            },
        ],
    });
    return data;
};

export const getAdminList = async (pageSize: number, pageNumber: number) => {
    const offset = (pageNumber - 1) * pageSize;
    const adminList = await User.findAndCountAll({
        order: [['createdAt', 'DESC']],
        where: {
            deleted: false,
            typeOfUser: ADMIN,
        },
        include: [
            {
                model: UserDetail,
            },
        ],
        offset,
        limit: pageSize,
    });
    return adminList;
};

export const editActiveInactiveDoctor = async (active: boolean, id: string) => {
    const user = await User.update(
        {
            active
        },
        {
            where: {
                id
            }
        }
    );
    return user;
} 