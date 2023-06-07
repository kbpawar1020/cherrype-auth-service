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

export const getRoleById = async (roleId: any) =>
    await Role.findOne({
        where: {
            id: roleId,
        },
        deleted: false,
        raw: true,
    })