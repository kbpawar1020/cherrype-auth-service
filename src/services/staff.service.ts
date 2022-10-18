import { Op, WhereOptions } from 'sequelize';
import db from '../models';
import {
    STAFF,
    DOCTOR,
    RECEPTIONIST,
    PRACTICESTAFF,
} from '../shared/constants/common-constants';
import { getDoctorTotalRating } from './review.service';
import { getRoleByName } from './role.service';

const Staff: any = db.staff;
const User: any = db.user;
const UserDetail: any = db.userDetail;
const Doctor: any = db.doctor;

export const getStaff = async (
    roleType: string,
    pageSize: number,
    pageNumber: number
) => {
    const offset = (pageNumber - 1) * pageSize;
    let whereClause: WhereOptions = {
        typeOfUser: STAFF,
        deleted: false,
    };
    if (roleType === DOCTOR) {
        const role = await getRoleByName(DOCTOR);
        whereClause = {
            ...whereClause,
            roleId: role.id,
        };
    }
    if (roleType === RECEPTIONIST) {
        const role = await getRoleByName(RECEPTIONIST);
        whereClause = {
            ...whereClause,
            roleId: role.id,
        };
    }
    if (roleType === PRACTICESTAFF) {
        const role = await getRoleByName(PRACTICESTAFF);
        whereClause = {
            ...whereClause,
            roleId: role.id,
        };
    }
    const data = await User.findAll({
        where: whereClause,
        order: [['createdAt', 'DESC']],
        include: [
            {
                model: Staff,
            },
            {
                model: UserDetail,
            },
            {
                model: Doctor,
            },
        ],
        offset,
        limit: pageSize,
    });

    /* eslint-disable no-await-in-loop */
    for (let index = 0; index < data.length; index++) {
        if (data[index] && data[index]?.staff) {
            data[index].staff.avgRating = (
                await getDoctorTotalRating(data[index].id)
            ).avgRating;
        }
    }
    return data;
};

export const getDoctorsById = async (id: any) =>
    await User.findAll({
        where: {
            typeOfUser: STAFF,
            id,
            roleId: 1,
            deleted: false
        },
        include: [
            {
                model: Staff,
            },
            {
                model: UserDetail,
            },
            {
                model: Doctor,
            },
        ],
    });

export const getPracticeStaffByDoctorId = async (
    pageSize: number,
    pageNumber: number,
    doctorId: any
) => {
    const offset = (pageNumber - 1) * pageSize;
    const data = await User.findAll({
        where: { deleted: false },
        include: [
            {
                model: Staff,
                where: {
                    doctorId,
                },
            },
            {
                model: UserDetail,
            },
            {
                model: Doctor,
            },
        ],
        offset,
        limit: pageSize,
    });
    return data;
};

export const getDoctorBasedOnFilter = async (searchKey: string) =>
    await User.findAll({
        where: {
            [Op.and]: [
                {
                    typeOfUser: STAFF,
                    roleId: 1,
                    deleted: false,
                },
                {
                    [Op.or]: [
                        {
                            '$userDetail.addressLine1$': {
                                [Op.iLike]: `%${searchKey}%`,
                            },
                        },
                        {
                            '$userDetail.addressLine2$': {
                                [Op.iLike]: `%${searchKey}%`,
                            },
                        },
                        {
                            '$userDetail.city$': {
                                [Op.iLike]: `%${searchKey}%`,
                            },
                        },
                        {
                            '$userDetail.country$': {
                                [Op.iLike]: `%${searchKey}%`,
                            },
                        },
                        {
                            '$userDetail.state$': {
                                [Op.iLike]: `%${searchKey}%`,
                            },
                        },
                        {
                            '$staff.specialization$': {
                                [Op.iLike]: `%${searchKey}%`,
                            },
                        },
                        {
                            '$user.firstName$': {
                                [Op.iLike]: `%${searchKey}%`,
                            },
                        },
                        {
                            '$user.lastName$': {
                                [Op.iLike]: `%${searchKey}%`,
                            },
                        },
                    ],
                },
            ],
        },
        attributes: ['typeOfUser', 'firstName', 'lastName'],
        include: [
            {
                model: Staff,
                attributes: ['specialization', 'yearsOfExperience'],
            },
            {
                model: UserDetail,
                attributes: ['city', 'state', 'country', 'profilePicture'],
            },
            {
                model: Doctor,
                attributes: ['consultationFee', 'followUpFee'],
            },
        ],
    });
