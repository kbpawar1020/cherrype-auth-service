import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const PatientsModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Patients = sequelize.define('patients', {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
        },
        user_id:{
            type: DataTypes.UUID,
        },
        gender:{
            type: DataTypes.STRING, 
        },
        profile_picture:{
            type: DataTypes.STRING, 
        },
        address_line1:{
            type: DataTypes.STRING, 
        },
        address_line2:{
            type: DataTypes.STRING, 
        },
        city:{
            type: DataTypes.STRING, 
        },
        state:{
            type: DataTypes.STRING, 
        },
        country:{
            type: DataTypes.STRING, 
        },
        dob:{
            type: DataTypes.STRING, 
        },
        blood_group:{
            type: DataTypes.STRING, 
        },
        marital_status:{
            type: DataTypes.STRING,
        },
        height:{
            type: DataTypes.STRING,
        },
        weight:{
            type: DataTypes.STRING,
        },
        emergency_contact:{
            type: DataTypes.STRING,
        },
        ...auditColumns,
    });
    return Patients;
};

export default PatientsModel;
