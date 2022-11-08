import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const SubscribeModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Subscribe = sequelize.define('subscribe', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        emailId: {
            type: DataTypes.STRING,
        },
        ...auditColumns,
    });
    return Subscribe;
};

export default SubscribeModel;
