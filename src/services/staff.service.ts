import { Op } from 'sequelize';
import db from '../models';
import { STAFF } from '../shared/constants/common-constants';

const Staff: any = db.staff;
const User: any = db.user;
const UserDetail: any = db.userDetail

export const getDoctors = async () => await Staff.findAll();

export const getDoctorBasedOnFilter = async (searchKey: string) => await User.findAll({
    where: {
        typeOfUser: STAFF,
    },
    attributes: ['typeOfUser', 'firstName', 'lastName'],
    include: [{
        model: Staff,
        attributes: ['specialization', 'yearsOfExperience'],
    }, {
        model: UserDetail,
        attributes: ['city', 'state', 'country', 'profilePicture'],
        where: {
            [Op.or]: [{
                city: {
                    [Op.iLike]: `%${searchKey}%`
                }
            }]
        },
    
    }]
});