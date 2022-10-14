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
    // for (let i = 0; i < data.length; i++) {
    //     data[i].rate = "new";
    // }

    console.log("data", data);
    const resp = await data.forEach((element: any) => {
        element.rate = "new"
    });
    // const newArr1 = await data.map((v:any) =>{
    //   console.log("---------------------------------",v.staff);
    //     ({...v, isActive: true})
    // } )

    // const respData = await data.map((element:any) => (   
    //     console.log();

    //     {...element}))
    // return await data.map((v:any) => {
    //     return  { ...v, isActive: true } 
    // })
    return data
};

export const getDoctorsById = async (id: any) =>
    await User.findAll({
        where: {
            typeOfUser: STAFF,
            id,
            roleId: 1,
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
