import { Op, WhereOptions } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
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
const QuickResponseCode: any = db.quickResponseCode;

export const getStaff = async (
    roleType: string,
    pageSize: number,
    pageNumber: number,
    topFiveRatedFlag: boolean
) => {
    const offset = (pageNumber - 1) * pageSize;
    let whereClause: WhereOptions = {
        typeOfUser: STAFF,
        deleted: false,
        active: true,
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

    let data
    if (!topFiveRatedFlag) {
        data = await User.findAndCountAll({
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
                    include: [
                        {
                            model: QuickResponseCode,
                        },
                    ],
                },
            ],
            offset,
            limit: pageSize
        });
    }
    else {
        data = await User.findAndCountAll({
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
                    include: [
                        {
                            model: QuickResponseCode,
                        },
                    ],
                },
            ],
        });
        return data;
    }

    /* eslint-disable no-await-in-loop */
    for (let index = 0; index < data?.rows?.length; index++) {
        if (data?.rows[index] && data?.rows[index]?.staff) {

            data.rows[index].staff.avgRating = (
                await getDoctorTotalRating(data?.rows[index].id)
            ).avgRating;
        }
    }
    const filterData = data?.rows.filter((item: any) => item?.staff?.avgRating != null);
    filterData.sort((a: any, b: any) => b.staff.avgRating - a.staff.avgRating);
    const slicedArray = await filterData.slice(0, 5);
    return topFiveRatedFlag ? slicedArray : data;
};

export const getDoctorById = async (id: any) => {
    const data = await User.findOne({
        where: {
            id,
        },
        attributes: { exclude: ['createdAt', 'createdBy', 'updatedAt', 'updatedBy', 'deleted'] },
        include: [
            {
                model: Staff,
                attributes: { exclude: ['createdAt', 'createdBy', 'updatedAt', 'updatedBy', 'deleted'] },
            },
            {
                model: UserDetail,
                attributes: { exclude: ['createdAt', 'createdBy', 'updatedAt', 'updatedBy', 'deleted'] },
            },
            {
                model: Doctor,
                attributes: { exclude: ['createdAt', 'createdBy', 'updatedAt', 'updatedBy', 'deleted'] },
                include: [
                    {
                        model: QuickResponseCode,
                        attributes: { exclude: ['createdAt', 'createdBy', 'updatedAt', 'updatedBy', 'deleted'] },
                    },
                ],
            },
        ],
    });
    if (data && data.staff) {
        data.staff.avgRating = (await getDoctorTotalRating(data?.id)).avgRating
    }
    return data
}

export const getPracticeStaffByDoctorId = async (
    pageSize: number,
    pageNumber: number,
    doctorId: any
) => {
    const offset = (pageNumber - 1) * pageSize;
    const data = await User.findAndCountAll({
        where: { deleted: false, active: true },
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

export const getDoctorBasedOnFilter = async (searchKey: string) => {
    const role = await getRoleByName(DOCTOR);
    return await User.findAll({
        attributes: ['id', 'firstName', 'lastName'],
        where: {
            [Op.and]: [
                {
                    typeOfUser: STAFF,
                    roleId: role.id,
                    deleted: false,
                    active: true,
                },
                {
                    [Op.or]: [
                        Sequelize.where(Sequelize.fn("concat",
                            Sequelize.col("user.firstName"), " ",
                            Sequelize.col("user.lastName"), " ",
                            Sequelize.col("staff.specialization"), " ",
                            Sequelize.col("userDetail.addressLine1"), " ",
                            Sequelize.col("userDetail.addressLine2"), " ",
                            Sequelize.col("userDetail.city"), " ",
                            Sequelize.col("userDetail.state"), " ",
                            Sequelize.col("userDetail.country")),
                            {
                                [Op.iLike]: `%${searchKey}%`
                            }),
                    ],
                },
            ],
        },
        include: [
            {
                model: Staff,
                attributes: ['specialization', 'yearsOfExperience']
            },
            {
                model: UserDetail,
                attributes: ['addressLine1', 'addressLine2', 'city', 'state', 'country']
            },
            {
                model: Doctor,
                attributes: ['consultationFee']
            },
        ],
    });
}

export const getRecentDoctorList = async (
    pageSize: number,
    pageNumber: number
) => {
    const offset = (pageNumber - 1) * pageSize;
    const role = await getRoleByName(DOCTOR);
    return await User.findAndCountAll({
        attributes: ['id', 'firstName', 'lastName', 'createdAt'],
        order: [['createdAt', 'DESC']],
        where: {
            typeOfUser: STAFF,
            roleId: role.id,
            deleted: false,
            active: true
        },
        include: [
            {
                model: Staff,
                attributes: ['specialization']
            },
        ],
        offset,
        limit: pageSize
    })
}

export const getDoctorBySymptoms = async (specialization: any) => {
    const doctors = await User.findAll({
        attributes: ['firstName', 'lastName', 'id', 'typeOfUser', 'phoneNumber', 'email'],
        where: { active: true },
        include: [
            {
                model: UserDetail,
                attributes: ['gender', 'profilePicture', 'addressLine1', 'addressLine2', 'city', 'pinCode', 'state', 'country', 'emergencyContact', 'mapUrl', 'latitude', 'longitude']

            },
            {
                model: Staff,
                attributes: ['specialization', 'yearsOfExperience', 'avgRating', 'about'],
                where: { specialization },
            },
            {
                model: Doctor,
                attributes: ['consultationFee', 'followUpFee', 'upiId'],
            }
        ]
    });
    return doctors;
}