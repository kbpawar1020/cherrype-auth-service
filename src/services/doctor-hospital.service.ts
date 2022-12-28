import db from '../models';
import { Op, WhereOptions } from 'sequelize';

const DoctorHospital: any = db.doctorHospital;

export const getDoctorHospitalByDoctorId = async (filter: WhereOptions) => {
    DoctorHospital.findAll({
        where: filter,
    })
}