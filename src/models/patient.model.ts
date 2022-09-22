import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const PatientModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Patient = sequelize.define('patient', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId:{
            type: DataTypes.UUID,
        },
        gender:{
            type: DataTypes.STRING, 
        },
        profilePicture:{
            type: DataTypes.STRING, 
        },
        addressLine1:{
            type: DataTypes.STRING, 
        },
        addressLine2:{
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
        bloodGroup:{
            type: DataTypes.STRING, 
        },
        maritalStatus:{
            type: DataTypes.STRING,
        },
        height:{
            type: DataTypes.STRING,
        },
        weight:{
            type: DataTypes.STRING,
        },
        emergencyContact:{
            type: DataTypes.STRING,
        },
        ...auditColumns,
    });
    return Patient;
};

export default PatientModel;
