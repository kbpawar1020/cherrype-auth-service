import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const PushNotificationModel = (sequelize: Sequelize, _Sequelize: any) => {
    const PushNotification = sequelize.define('pushNotification', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.UUID,
        },
        token: {
            type: DataTypes.STRING,
        },
        deviceId: {
            type: DataTypes.STRING,
        },
        platform: {
            type: DataTypes.STRING,
        },
        appType: {
            type: DataTypes.STRING,
        },
        isLogIn: {
            type: DataTypes.BOOLEAN,
        },
        ...auditColumns,
    });
    return PushNotification;
};

export default PushNotificationModel;
