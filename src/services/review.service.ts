import db from '../models';

const Review: any = db.review;

export const addDoctorReview = async (body: any) => {
    const { userId, doctorId, rate, comment } = body;
    return await Review.create({
        createdBy:userId,
        doctorId,
        rate,
        comment,
    });
};
