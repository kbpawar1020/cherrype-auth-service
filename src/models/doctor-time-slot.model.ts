import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const DoctorTimeSlotModel = (sequelize: Sequelize, _Sequelize: any) => {
    const DoctorTimeSlot = sequelize.define('doctorTimeSlot', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        doctorId:{
            type: DataTypes.UUID,
        },
        timeSlotData:{
            type:DataTypes.TEXT
        },
        differ:{
            type:DataTypes.STRING
        },
        ...auditColumns,
    });
    return DoctorTimeSlot;
};

export default DoctorTimeSlotModel;