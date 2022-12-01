import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const FeedbackModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Feedback = sequelize.define('feedback', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.STRING,
        },
        feedbackTitle: {
            type: DataTypes.STRING,
        },
        feedbackDescription: {
            type: DataTypes.STRING,
        },
        feedbackDate: {
            type: DataTypes.STRING,
        },
        status: {
            type: DataTypes.BOOLEAN
        },
        ...auditColumns,
    });
    return Feedback;
};

export default FeedbackModel;
