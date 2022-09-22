import { WhereOptions } from 'sequelize/types';
import db from '../models';
import { getPasswordHash } from '../shared/utils/auth-utils';

const User: any = db.user;

export const createUser = async (
    first_name: string,
    middle_name: string,
    last_name: string,
    phone_number: string,
    email: string,
    password: string,
    role_id: number,
    active: string
) => {
    const hashedPassword = await getPasswordHash(password);
    return await User.create({
        first_name:first_name ,
        middle_name:middle_name,
        last_name:last_name,
        phone_number:phone_number,
        email:email,
        password: hashedPassword,
        RoleId: role_id,
        active:active
    });
};

export const getAllUsers = async () => await User.findAll();

export const getUser = async (filter: WhereOptions) =>
    await User.findOne({
        where: filter,
    });

export const getUserByEmailId = async (email: string) =>
    await User.scope('withPassword').findOne({ where: { email } });

export const findOrCreateUser = async (filter: WhereOptions) =>
    await User.findOrCreate({ where: filter });
