import { WhereOptions } from 'sequelize';
import db from '../models';

const DoctorHospital: any = db.doctorHospital;
const User: any = db.user;
const UserDetail: any = db.user;
const Doctor: any = db.doctor;

export const getDoctorHospitalByDoctorId = async (id: any) => {
    User.findAll({
        where: { id },
        include: [
            {
                model: DoctorHospital,
            },
            {
                model: UserDetail
            },
            {
                model: Doctor
            }
        ],
    })
}

export const addDoctorsHospital = async (body: any) => {
    const { hospitalId, doctorId } = body
    await DoctorHospital.create({
        hospitalId,
        doctorId,
        isPrimary: false
    })
}