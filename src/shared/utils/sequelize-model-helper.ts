import { DataTypes } from 'sequelize';

export const auditColumns = {
    created_on: {
        type: DataTypes.STRING,
    },
    created_by: {
        type: DataTypes.STRING,
    },
    updated_on: {
        type: DataTypes.STRING,
    },
    updated_by: {
        type: DataTypes.STRING,
    },
    deleted: {
        type: DataTypes.BOOLEAN,
    },
};
