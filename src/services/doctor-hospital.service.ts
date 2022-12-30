import { WhereOptions } from 'sequelize';
import db from '../models';

const DoctorHospital: any = db.doctorHospital;

export const getDoctorHospitalByDoctorId = async (id: any) => {
    const data = await DoctorHospital.findAll({
        where: { doctorId: id },
    });
    return data;
}

export const addDoctorsHospital = async (body: any) => {
    const { hospitalId, doctorId } = body
    await DoctorHospital.create({
        hospitalId,
        doctorId,
        isPrimary: false
    })
}