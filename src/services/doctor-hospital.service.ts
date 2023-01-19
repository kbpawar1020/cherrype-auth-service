import db from '../models';

const DoctorHospital: any = db.doctorHospital;

export const getDoctorHospitalByDoctorId = async (id: any) => {
    const data = await DoctorHospital.findAll({
        where: { doctorId: id },
        order: [['createdAt', 'ASC']],
    });
    return data;
}

export const checkHospitalExists = async (doctorId: any, hospitalId: any) => {
    const data = await DoctorHospital.findOne(
        {
            where: {
                doctorId,
                hospitalId,
            }
        }
    );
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

export const deleteHospitalByDoctorId = async (doctorId: string, hospitalId: string) => {
    await DoctorHospital.destroy({
        where: {
            doctorId,
            hospitalId,
        },
    });
}

export const setPrimaryHospitalByDoctorId = async (id: any, isPrimary: boolean) => {
    await DoctorHospital.update({
        isPrimary,
    }, {
        where: { id }

    })
}