import { Op } from 'sequelize';
import db from '../models';
import { STAFF } from '../shared/constants/common-constants';

const Staff: any = db.staff;
const User: any = db.user;
const UserDetail: any = db.userDetail;

export const getDoctors = async () =>
    await User.findAll({
        where: {
            typeOfUser: STAFF,
        },
        include: [
            {
                model: Staff,
            },
            {
                model: UserDetail,
            },
        ],
    });

export const getDoctorsById = async (id: any) =>
    await User.findAll({
        where: {
            typeOfUser: STAFF,
            id,
        },
        include: [
            {
                model: Staff,
            },
            {
                model: UserDetail,
            },
        ],
    });

export const getDoctorBasedOnFilter = async (searchKey: string) =>
    await User.findAll({
        where: {
            [Op.and]: [
                {
                    typeOfUser: STAFF,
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
        ],
    });
