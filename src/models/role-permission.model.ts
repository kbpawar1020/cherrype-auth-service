import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';
import RoleModel from './role.model';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const RolePermissionModel = (sequelize: Sequelize, _Sequelize: any) => {
    const RolePermission = sequelize.define('role_permissions', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
        },
        RoleId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'roles',
                key: 'id',
            },
        },
        PermissionId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'permissions',
                key: 'id',
            },
        },
        ...auditColumns,
    });
    return RolePermission;
};

export default RolePermissionModel;
