import db from '../models';

const Role: any = db.role;

export const getRoleByName = async (roleName: string) =>
    await Role.findOne({
        where: {
            name: roleName,
        },
        deleted: false,
    });

export const getAllRoles = async () => {
    const dataResponse = await Role.findAll({ where: { deleted: false } });
    return dataResponse;
};
