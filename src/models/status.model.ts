import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const StatusModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Status = sequelize.define('statuses',{
        id: {
            type: DataTypes.UUID,
            primaryKey: true
        },
        name:{
            type:DataTypes.STRING
        },
        is_active:{
            type:DataTypes.BOOLEAN
        },
        ...auditColumns,
    });
    return Status;
};

export default StatusModel;
