import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const DoctorModel = (sequelize: Sequelize, _Sequelize: any) => {
    const DoctorDetails = sequelize.define(
        'doctorDetails',
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },
            userId: {
                type: DataTypes.UUID, 
            },
            specialization: {
                type: DataTypes.STRING,
            },
            yearsOfExperience: {
                type: DataTypes.STRING,
            },
            ...auditColumns,
        },
       
    );
    return DoctorDetails;
};

export default DoctorModel;
