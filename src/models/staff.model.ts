import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const StaffModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Staff = sequelize.define(
        'staff',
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
    return Staff;
};

export default StaffModel;
