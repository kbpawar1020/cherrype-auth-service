import { WhereOptions } from 'sequelize/types';
import db from '../models';
import { getPasswordHash } from '../shared/utils/auth-utils';

const User: any = db.user;

export const createUser = async (body: any) => {
    const { firstName, middleName, lastName, phoneNumber, email, password, roleId, active } = body;
    const hashedPassword = await getPasswordHash(password);

    const user = await User.findOne({ where: { phoneNumber } })

    if (!user) {
        await User.create({
            firstName,
            middleName,
            lastName,
            phoneNumber,
            email,
            password: hashedPassword,
            roleId,
            active
        });
    } else {
        await User.update({
            firstName,
            middleName,
            lastName,
            phoneNumber,
            email,
            password: hashedPassword,
            roleId,
            active
        }, {
            where: {
                phoneNumber
            }
        });
    }

};

export const getAllUsers = async () => await User.findAll();

export const getUser = async (filter: WhereOptions) =>
    await User.findOne({
        where: filter,
    });

export const getUserByEmailId = async (filter: WhereOptions) =>
    await User.scope('withPassword').findOne({ where: { filter } });

export const findOrCreateUser = async (filter: WhereOptions) =>
    await User.findOrCreate({ where: filter });