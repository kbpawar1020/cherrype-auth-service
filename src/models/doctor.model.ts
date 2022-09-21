import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const DoctorModel = (sequelize: Sequelize, _Sequelize: any) => {
    const User = sequelize.define(
        'doctor_details',
        {
            id: {
                type: DataTypes.UUID,
                autoIncrement: true,
                primaryKey: true,
            },
            user_id: {
                type: DataTypes.UUID, 
            },
            specialization: {
                type: DataTypes.STRING,
            },
            years_of_experience: {
                type: DataTypes.STRING,
            },
            ...auditColumns,
        },
       
    );
    return User;
};

export default DoctorModel;
