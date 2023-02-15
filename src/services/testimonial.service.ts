import db from '../models';

const Testimonial: any = db.testimonial;

export const createTestimonial = async (name: any, age: any, designation: any, message: any, profilePhoto: any) => {
    const data = await Testimonial.create({
        name,
        age,
        designation,
        message,
        profilePhoto
    })
    return data;
}

export const getTestimonial = async () => {
    const data = await Testimonial.findAll({
        where: {
            deleted: false
        }
    })
    return data;
}

export const updateTestimonialById = async (id: any, name: any, age: any, designation: any, message: any, profilePhoto: any) => {
    const data = await Testimonial.update(
        {
            name,
            age,
            designation,
            message,
            profilePhoto
        },
        {
            where: {
                id
            }
        })
    return data;
}