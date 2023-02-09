import { Sequelize } from 'sequelize';
import config from '../config/db.config';
import StaffModel from './staff.model';
import PermissionModel from './permission.model';
import RolePermissionModel from './role-permission.model';
import RoleModel from './role.model';
import UserOTPModel from './user-otp.model';
import UserModel from './user.model';
import UserDetailModel from './user-details.model';
import PatientModel from './patients.model';
import DoctorModel from './doctor.model';
import ReviewModel from './review.model';
import QuickResponseCodeModel from './quick-response-code.model';
import EnquiryModel from './enquiry.model';
import SubscribeModel from './subscribe.model';
import OnboardDoctorModel from './onBoardDoctor.model';
import PushNotificationModel from './push-notification-token.model';
import FeedbackModel from './feedback.model';
import DoctorHospitalModel from './doctor-hospital.model';
import TestimonialModel from './testimonial.model';

const sequelize = new Sequelize(config.DB, config.USER, config.PASSWORD, {
    host: config.HOST,
    port: config.DB_PORT,
    dialect: config.dialect,
    operatorsAliases: <any>0,
    pool: {
        max: config.pool.max,
        min: config.pool.min,
        acquire: config.pool.acquire,
        idle: config.pool.idle,
    },
});
const db: any = {
    Sequelize,
    sequelize,
    user: UserModel(sequelize, Sequelize),
    userOTP: UserOTPModel(sequelize, Sequelize),
    role: RoleModel(sequelize, Sequelize),
    staff: StaffModel(sequelize, Sequelize),
    permission: PermissionModel(sequelize, Sequelize),
    rolePermission: RolePermissionModel(sequelize, Sequelize),
    userDetail: UserDetailModel(sequelize, Sequelize),
    patient: PatientModel(sequelize, Sequelize),
    doctor: DoctorModel(sequelize, Sequelize),
    review: ReviewModel(sequelize, Sequelize),
    quickResponseCode: QuickResponseCodeModel(sequelize, Sequelize),
    enquiry: EnquiryModel(sequelize, Sequelize),
    subscribe: SubscribeModel(sequelize, Sequelize),
    onboardDoctor: OnboardDoctorModel(sequelize, Sequelize),
    pushNotification: PushNotificationModel(sequelize, Sequelize),
    feedback: FeedbackModel(sequelize, Sequelize),
    doctorHospital: DoctorHospitalModel(sequelize, Sequelize),
    testimonial: TestimonialModel(sequelize, Sequelize),
};

db.role.belongsToMany(db.permission, { through: db.rolePermission });
db.permission.belongsToMany(db.role, { through: db.rolePermission });

db.role.hasMany(db.user);
db.user.belongsTo(db.role);

db.permission.hasMany(db.rolePermission);
db.rolePermission.belongsTo(db.permission);

db.role.hasMany(db.rolePermission);
db.rolePermission.belongsTo(db.role);

db.user.hasOne(db.staff);
db.staff.belongsTo(db.user, { foreignKey: 'userId' });
db.user.hasOne(db.userDetail);
db.userDetail.belongsTo(db.user, { foreignKey: 'userId' });
db.user.hasOne(db.doctor);
db.doctor.belongsTo(db.user, { foreignKey: 'userId' });

db.user.belongsTo(db.doctorHospital, {
    foreignKey: 'id',
    targetKey: 'doctorId',
});

db.doctor.belongsTo(db.quickResponseCode, {
    foreignKey: 'userId',
    targetKey: 'doctorId',
});

export default db;
