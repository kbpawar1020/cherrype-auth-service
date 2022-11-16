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
    const pagination = topFiveRatedFlag ? `offset : ${offset}, limit: ${pageSize}` : ''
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
    const data = await User.findAndCountAll({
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
        pagination
    });

    /* eslint-disable no-await-in-loop */
    for (let index = 0; index < data.rows.length; index++) {
        if (data.rows[index] && data.rows[index]?.staff) {

            data.rows[index].staff.avgRating = (
                await getDoctorTotalRating(data.rows[index].id)
            ).avgRating;
        }
    }

    // data.rows.sort((a:any, b:any) => {
     
    //     if(a.staff && b.staff){
    //         return a.staff.avgRating - b.staff.avgRating
    //     }
    // });
    // const slicedArray = await data.rows.slice(0, 5);
    return data;
};

export const getTopFiveRatedStaff = async (
    roleType: string,
) => {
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
                include: [
                    {
                        model: QuickResponseCode,
                    },
                ],
            },
        ]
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



export const getDoctorById = async (id: any) =>
    await User.findOne({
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
