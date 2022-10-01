import db from '../models';

const Role: any = db.role;

export const getRoleByName = async (roleName: string) =>
    await Role.findOne({
        where: {
            name: roleName
        },
        deleted: false
    });