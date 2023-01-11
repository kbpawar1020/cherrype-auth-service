import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const DoctorHospitalModel = (sequelize: Sequelize, _Sequelize: any) => {
    const DoctorHospital = sequelize.define('doctorHospital', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        hospitalId: {
            type: DataTypes.UUID,
        },
        doctorId: {
            type: DataTypes.UUID,
        },
        isPrimary: {
            type: DataTypes.BOOLEAN,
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
    },);
    return DoctorHospital;
};

export default DoctorHospitalModel;