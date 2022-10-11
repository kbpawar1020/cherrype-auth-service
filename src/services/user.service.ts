import { Op, WhereOptions } from 'sequelize';
import { NextFunction } from 'express';
import JWT from 'jsonwebtoken';
import db from '../models';
import { getPasswordHash } from '../shared/utils/auth-utils';
import { STAFF, PATIENT, DOCTOR } from '../shared/constants/common-constants';
import { getRoleByName } from './role.service';
import { sendMail } from '../shared/utils/email';
import { getAccountSetupEmailContent } from '../shared/email-templates/account-setup';

const User: any = db.user;
const UserDetail: any = db.userDetail;
const Patient: any = db.patient;
const Staff: any = db.staff;
const Doctor: any = db.doctor;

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
    } = body;
    let hashedPassword = '';
    if (password) {
        hashedPassword = await getPasswordHash(password);
    }
    let message;
    let patientData;
    let token = '';
    const user = await User.findOne({ where: { phoneNumber } });
    if (!user) {
        const data = await User.create({
            firstName,
            middleName,
            lastName,
            phoneNumber,
            email,
            password: hashedPassword,
            roleId,
            typeOfUser,
            active,
            deleted: false,
        });
        await UserDetail.create({
            userId: data.id,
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
            deleted: false,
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
                deleted: false,
            });
        }
        const role = await getRoleByName(DOCTOR);
        if (roleId === role.id) {
            await Doctor.create({
                userId: data.id,
                consultationFee,
                followUpFee,
                deleted: false,
            });
        }
        token = JWT.sign(
            { userId: data.id },
            `${process.env.JWT_SECRET_FOR_PASSWORD_RESET_TOKEN}`,
            {
                algorithm: 'HS256',
                expiresIn: process.env.JWT_PASSWORD_RESET_TOKEN_EXPIRY_SECONDS,
            }
        );
        sendMail(
            email,
            `${process.env.EMAIL_SUBJECT}`,
            getAccountSetupEmailContent(
                `${process.env.RESET_PASSWORD_BASE_URL}?token=${token}`,
                `${firstName} ${lastName}`
            ),
            ''
        );
        message = 'User added successfully';
    }
    if (user) {
        await User.update(
            {
                firstName,
                middleName,
                lastName,
                phoneNumber,
                email,
                password: hashedPassword,
                roleId,
                active,
            },
            {
                where: {
                    id: user.id,
                },
            }
        );

        await UserDetail.update(
            {
                userId: user.userId,
                gender,
                profilePicture,
                addressLine1,
                addressLine2,
                city,
                state,
                country,
                dob,
                maritalStatus,
                emergencyContact,
            },
            {
                where: {
                    userId: user.id,
                },
            }
        );

        if (typeOfUser === PATIENT) {
            patientData = await Patient.update(
                {
                    userId: user.id,
                    bloodGroup,
                    height,
                    weight,
                },
                {
                    where: {
                        userId: user.id,
                    },
                }
            );
        }
        if (typeOfUser === STAFF) {
            await Staff.update(
                {
                    userId: user.id,
                    specialization,
                    yearsOfExperience,
                    imaNo,
                    doctorId,
                },
                {
                    where: {
                        userId: user.id,
                    },
                }
            );
        }
        const role = await getRoleByName(DOCTOR);
        if (roleId === role.id) {
            await Doctor.update(
                {
                    userId: user.id,
                    consultationFee,
                    followUpFee,
                },
                {
                    where: {
                        userId: user.id,
                    },
                }
            );
        }
        message = 'User Updated Successfully';
    }
    return { message, patientData, token };
};

export const getAllUsers = async () =>
    await User.findAll({
        where: { deleted: false },
    });

export const getUser = async (filter: WhereOptions) =>
    await User.findOne({
        where: filter,
        deleted: false,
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
    await User.scope('withPassword').findOne({ where: filter, deleted: false });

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
        state,
        country,
        maritalStatus,
        emergencyContact,
        height,
        weight,
        specialization,
        yearsOfExperience,
    } = req.body;
    try {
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
                    state,
                    country,
                    maritalStatus,
                    emergencyContact,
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
