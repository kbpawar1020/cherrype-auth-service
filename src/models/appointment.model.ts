import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const AppointmentModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Appointments = sequelize.define('appointments', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        userId:{
            type: DataTypes.UUID,
        },
        doctorId:{
            type: DataTypes.UUID,
        },
        status:{
            type:DataTypes.STRING
        },
        ...auditColumns,
    });
    return Appointments;
};

export default AppointmentModel;
