import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const QuickResponseCodeModel = (sequelize: Sequelize, _Sequelize: any) => {
    const QuickResponseCode = sequelize.define('quickResponseCode', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        doctorId: {
            type: DataTypes.UUID,
        },
        qrCodeLink: {
            type: DataTypes.STRING,
        },
        qrType: {
            type: DataTypes.STRING,
        },
        ...auditColumns,
    });
    return QuickResponseCode;
};

export default QuickResponseCodeModel;
