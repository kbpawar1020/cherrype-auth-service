import { DataTypes } from 'sequelize';

export const auditColumns = {
    createdOn: {
        type: DataTypes.DATE,
    },
    createdBy: {
        type: DataTypes.STRING,
    },
    updatedOn: {
        type: DataTypes.DATE,
    },
    updatedBy: {
        type: DataTypes.STRING,
    },
    deleted: {
        type: DataTypes.BOOLEAN,
    },
};
