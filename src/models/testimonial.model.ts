import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const TestimonialModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Testimonial = sequelize.define('testimonial', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
        },
        age: {
            type: DataTypes.STRING,
        },
        designation: {
            type: DataTypes.STRING,
        },
        message: {
            type: DataTypes.STRING,
        },
        profilePhoto: {
            type: DataTypes.STRING,
        },
        ...auditColumns,
    });
    return Testimonial;
};

export default TestimonialModel;
