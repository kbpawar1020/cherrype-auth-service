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
            type: DataTypes.UUID,
        },
        consultationFee: {
            type: DataTypes.FLOAT,
        },
        followUpFee: {
            type: DataTypes.FLOAT,
        },
        pgKeyId: {
            type: DataTypes.STRING,
        },
        pgKeySecrete: {
            type: DataTypes.STRING,
        },
        pgAccountId: {
            type: DataTypes.STRING,
        },
        upiId: {
            type: DataTypes.STRING,
        },
        subMerchantId: {
            type: DataTypes.STRING,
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
    return Doctor;
};

export default DoctorModel;
