import { Op, WhereOptions } from 'sequelize';
import db from '../models';
import { STAFF, DOCTOR, RECEPTIONIST } from '../shared/constants/common-constants';
import { getRoleByName } from './role.service';

const Staff: any = db.staff;
const User: any = db.user;
const UserDetail: any = db.userDetail;

export const getDoctors = async (roleType: string) => {
    let whereClause: WhereOptions = {        
        typeOfUser: STAFF,
    };
    if(roleType === DOCTOR) {
       const role = await getRoleByName(DOCTOR);
       whereClause = {
           ...whereClause,
           roleId: role.id
       }
    }
    if(roleType === RECEPTIONIST) {
        const role = await getRoleByName(RECEPTIONIST);
        whereClause = {
            ...whereClause,
            roleId: role.id
        }
     }
   return await User.findAll({
        where: whereClause,
        include: [
            {
                model: Staff,
            },
            {
                model: UserDetail,
            },
        ],
    });
}
    export const getDoctorsById = async (id: any) =>
        await User.findAll({
            where: {
                typeOfUser: STAFF,
                id,
                roleId: 1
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
                        roleId: 1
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
function filter(filter: any) {
    throw new Error('Function not implemented.');
}

