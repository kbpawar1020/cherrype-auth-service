import { DataTypes, Sequelize } from "sequelize";
import { auditColumns } from "../shared/utils/sequelize-model-helper";

/* eslint @typescript-eslint/no-unused-vars: "off" */
const OnBoardDoctorModel = (sequelize: Sequelize, _Sequelize: any) => {
    const OnBoardDoctor = sequelize.define('onBoardDoctor', {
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
        hospitalId: {
            type: DataTypes.UUID,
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
        pincode: {
            type: DataTypes.INTEGER,
        },
        state: {
            type: DataTypes.STRING,
        },
        country: {
            type: DataTypes.STRING,
        },
        avgTicketSize:{
            type: DataTypes.FLOAT,
        },
        accountNumber: {
            type: DataTypes.STRING,
        },
        accountNumberFilePath: {
            type: DataTypes.STRING,
        },
        ifsc: {
            type: DataTypes.STRING,
        },
        ifscFilePath: {
            type: DataTypes.STRING,
        },
        registrationNumber: {
            type: DataTypes.STRING,
        },
        registrationDetailFilePath: {
            type: DataTypes.STRING,
        },
        pancard: {
            type: DataTypes.STRING,
        },
        pancardFilePath: {
            type: DataTypes.STRING,
        },
        shopActNumber: {
            type: DataTypes.STRING,
        },
        shopActFilePath: {
            type: DataTypes.STRING,
        },
        status:{
            type: DataTypes.STRING,
        },
        ...auditColumns,
    });
    return OnBoardDoctor;
}

export default OnBoardDoctorModel;