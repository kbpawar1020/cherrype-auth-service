import { DataTypes, Sequelize } from "sequelize";
import { auditColumns } from "../shared/utils/sequelize-model-helper";

/* eslint @typescript-eslint/no-unused-vars: "off" */
const RegistrationModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Registration = sequelize.define('registration', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        firstName: {
            type: DataTypes.STRING,
        },
        lastName: {
            type: DataTypes.STRING,
        },
        phoneNumber: {
            type: DataTypes.STRING,
        },
        email: {
            type: DataTypes.STRING,
        },
        hospitalName: {
            type: DataTypes.STRING,
        },
        specialization: {
            type: DataTypes.STRING,
        },
        addressLine1: {
            type: DataTypes.STRING,
        },
        addressLine2: {
            type: DataTypes.STRING,
        },
        city: {
            type: DataTypes.STRING,
        },
        pinCode: {
            type: DataTypes.INTEGER,
        },
        state: {
            type: DataTypes.STRING,
        },
        country: {
            type: DataTypes.STRING,
        },
        ...auditColumns,
    });
    return Registration;
}

export default RegistrationModel;