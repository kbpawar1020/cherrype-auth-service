import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';
import RoleModel from './role.model';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const RolePermissionModel = (sequelize: Sequelize, _Sequelize: any) => {
    const RolePermission = sequelize.define('rolePermission', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
        },
        roleId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'role',
                key: 'id',
            },
        },
        permissionId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'permission',
                key: 'id',
            },
        },
        ...auditColumns,
    });
    return RolePermission;
};

export default RolePermissionModel;
