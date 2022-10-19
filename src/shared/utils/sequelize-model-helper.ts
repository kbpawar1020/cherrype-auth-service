import { DataTypes } from 'sequelize';

export const auditColumns = {
    createdOn: {
        type: DataTypes.DATE,
    },
    createdBy: {
        type: DataTypes.UUID,
    },
    updatedOn: {
        type: DataTypes.DATE,
    },
    updatedBy: {
        type: DataTypes.UUID,
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
};
