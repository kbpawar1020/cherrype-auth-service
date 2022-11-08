import { DataTypes, Sequelize } from 'sequelize';
import { auditColumns } from '../shared/utils/sequelize-model-helper';

/* eslint @typescript-eslint/no-unused-vars: "off" */
const EnquiryModel = (sequelize: Sequelize, _Sequelize: any) => {
    const Enquiry = sequelize.define('enquiry', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        ...auditColumns,
    });
    return Enquiry;
};

export default EnquiryModel;
