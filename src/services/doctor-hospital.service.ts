import { WhereOptions } from 'sequelize';
import db from '../models';

const DoctorHospital: any = db.doctorHospital;

export const getDoctorHospitalByDoctorId = async (filter: WhereOptions) => {
    DoctorHospital.findAll({
        where: filter,
    })
}