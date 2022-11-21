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
        email: {
            type: DataTypes.STRING,
        },
        isSubscribe: {
            type: DataTypes.BOOLEAN,
        },
        ...auditColumns,
    });
    return Subscribe;
};

export default SubscribeModel;
