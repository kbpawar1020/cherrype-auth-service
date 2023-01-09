import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';
import { STAFF, PATIENT, ADMIN } from '../shared/constants/common-constants';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const UserModel = (sequelize: Sequelize, _Sequelize: any) => {
    const User = sequelize.define(
        'user',
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },
            typeOfUser: {
                type: DataTypes.STRING,
            },
            firstName: {
                type: DataTypes.STRING,
            },
            middleName: {
                type: DataTypes.STRING,
            },
            lastName: {
                type: DataTypes.STRING,
            },
            phoneNumber: {
                type: DataTypes.STRING,
            },
            email: {
                type: DataTypes.STRING,
            },
            password: {
                type: DataTypes.STRING,
            },
            roleId: {
                type: DataTypes.INTEGER,
            },
            active: {
                type: DataTypes.BOOLEAN,
            },

            ...auditColumns,
        },
        {
            defaultScope: {
                attributes: { exclude: ['password', 'createdAt', 'createdBy', 'updatedAt', 'updatedBy', 'deleted'] },
            },
            scopes: {
                withPassword: {
                    attributes: { exclude: [] },
                },
            },
            hooks: {
                afterCreate: (record: any) => {
                    /* eslint no-param-reassign: "off" */
                    delete record.dataValues.password;
                },
                afterUpdate: (record: any) => {
                    /* eslint no-param-reassign: "off" */
                    delete record.dataValues.password;
                },
            },
        }
    );
    return User;
};

export default UserModel;
