import { DataTypes, Sequelize } from 'sequelize';
import { DOCTOR, RECEPTIONIST } from '../shared/constants/common-constants';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const StaffModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Staff = sequelize.define('staff', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.UUID,
        },
        doctorId: {
            type: DataTypes.UUID,
        },
        imaNo: {
            type: DataTypes.STRING,
        },
        specialization: {
            type: DataTypes.STRING,
        },
        yearsOfExperience: {
            type: DataTypes.STRING,
        },
        avgRating: {
            type: DataTypes.INTEGER,
        },
        about: {
            type: DataTypes.STRING,
        },
        qualification:{
            type:DataTypes.STRING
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
    return Staff;
};

export default StaffModel;
