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

export const getDoctorBasedOnFilter = async (searchKey: string) => {
    const role = await getRoleByName(DOCTOR);
    return await User.findAll({
        where: {
            [Op.and]: [
                {
                    typeOfUser: STAFF,
                    roleId: role.id,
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
}


export const getRecentDoctorList = async (
    pageSize: number,
    pageNumber: number
) => {
    const offset = (pageNumber - 1) * pageSize;
    const role = await getRoleByName(DOCTOR);
    return await User.findAndCountAll({
        where: {
            typeOfUser: STAFF,
            roleId: role.id,
            deleted: false
        },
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
    })

}