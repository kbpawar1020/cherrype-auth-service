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
        staffType: {
            type: DataTypes.ENUM(DOCTOR, RECEPTIONIST),
        },
        userId: {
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
        ...auditColumns,
    });
    return Staff;
};

export default StaffModel;
