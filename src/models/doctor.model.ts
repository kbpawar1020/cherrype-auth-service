import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const DoctorModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Doctor = sequelize.define('doctor', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.UUID
        },
        consultationFees: {
            type: DataTypes.STRING,
        },
        followUpFees: {
            type: DataTypes.STRING,
        },
        ...auditColumns,
    });
    return Doctor;
};

export default DoctorModel;
