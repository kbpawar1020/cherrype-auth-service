import { DataTypes } from 'sequelize';

export const auditColumns = {
    createdOn: {
        type: DataTypes.STRING,
    },
    createdBy: {
        type: DataTypes.STRING,
    },
    updatedOn: {
        type: DataTypes.STRING,
    },
    updatedBy: {
        type: DataTypes.STRING,
    },
    deleted: {
        type: DataTypes.BOOLEAN,
    },
};
