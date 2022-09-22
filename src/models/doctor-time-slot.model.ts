import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const DoctorTimeSlotModel = (sequelize: Sequelize, _Sequelize: any) => {
    const DoctorTimeSlot = sequelize.define('doctorTimeSlots', {
        id: {
            type: DataTypes.UUID,
            primaryKey: true
        },
        doctor_id:{
            type: DataTypes.UUID,
        },
        time_slot_data:{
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