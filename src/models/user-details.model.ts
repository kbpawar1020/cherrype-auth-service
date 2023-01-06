import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const UserDetailModel = (sequelize: Sequelize, _Sequelize: any) => {
    const UserDetails = sequelize.define('userDetails', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.UUID,
        },
        gender: {
            type: DataTypes.STRING,
        },
        profilePicture: {
            type: DataTypes.STRING,
        },
        addressLine1: {
            type: DataTypes.STRING,
        },
        addressLine2: {
            type: DataTypes.STRING,
        },
        city: {
            type: DataTypes.STRING,
        },
        pinCode: {
            type: DataTypes.INTEGER,
        },
        state: {
            type: DataTypes.STRING,
        },
        country: {
            type: DataTypes.STRING,
        },
        dob: {
            type: DataTypes.STRING,
        },
        maritalStatus: {
            type: DataTypes.STRING,
        },
        emergencyContact: {
            type: DataTypes.STRING,
        },
        panNumber: {
            type: DataTypes.STRING,
        },
        aadharNumber: {
            type: DataTypes.STRING,
        },
        isKycCompleted: {
            type: DataTypes.BOOLEAN
        },
        mapUrl: {
            type: DataTypes.STRING
        },
        longitude: {
            type: DataTypes.DECIMAL(11, 8)
        },
        latitude: {
            type: DataTypes.DECIMAL(11, 8)
        },
        ...auditColumns,
    },
        {
            defaultScope: {
                attributes: { exclude: ['createdAt', 'createdBy', 'updatedAt', 'updatedBy', 'deleted'] },
            },
            scopes: {
                withAuditColumns: {
                    attributes: { exclude: [] },
                },
            },
        },
    );
    return UserDetails;
};

export default UserDetailModel;
