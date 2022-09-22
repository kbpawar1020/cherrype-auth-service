import db from '../models';
const Doctor: any = db.doctor;

export const createDoctor = async (
body: any
) => {
    const {userId , specialization , yearsOfExperience } = body
    return await Doctor.create({
        userId,
        specialization,
        yearsOfExperience
    });
};
