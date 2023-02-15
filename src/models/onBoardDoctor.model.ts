import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const OnboardDoctorModel = (sequelize: Sequelize, _Sequelize: any) => {
    const OnboardDoctor = sequelize.define('onboardDoctor', {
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
        avgTicketSize: {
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
        panCard: {
            type: DataTypes.STRING,
        },
        panCardFilePath: {
            type: DataTypes.STRING,
        },
        shopActNumber: {
            type: DataTypes.STRING,
        },
        shopActFilePath: {
            type: DataTypes.STRING,
        },
        status: {
            type: DataTypes.STRING,
        },
        latitude: {
            type: DataTypes.STRING,
        },
        longitude: {
            type: DataTypes.STRING,
        },
        upiId: {
            type: DataTypes.STRING,
        },
        mapUrl: {
            type: DataTypes.STRING,
        },
        imaNo: {
            type: DataTypes.STRING,
        },
        hospitalName: {
            type: DataTypes.STRING,
        },
        qualification: {
            type: DataTypes.STRING,
        },
        ...auditColumns,
    },
    {
        defaultScope: {
            attributes: { exclude: ['createdAt', 'createdBy', 'updatedAt', 'updatedBy', 'deleted'] },
        },
        scopes: {
            withAuditColumns: {
                attributes: { exclude: [] },
            },
        },
    },);
    return OnboardDoctor;
};

export default OnboardDoctorModel;
