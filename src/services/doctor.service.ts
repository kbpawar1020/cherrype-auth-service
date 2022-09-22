import db from '../models';
const Doctor: any = db.doctor;

export const createDoctor = async (
    user_id: any,
    specialization: any,
    years_of_experience: any
) => {
 
    return await Doctor.create({
        user_id,
        specialization,
        years_of_experience
    });
};
