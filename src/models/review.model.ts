import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const ReviewModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Review = sequelize.define('review', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.STRING,
        },
        doctorId: {
            type: DataTypes.STRING,
        },
        rate: {
            type: DataTypes.STRING,
        },
        reviewComment: {
            type: DataTypes.STRING,
        },
        ...auditColumns,
    });
    return Review;
};

export default ReviewModel;
