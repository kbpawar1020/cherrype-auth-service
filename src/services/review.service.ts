import db from '../models';

const Review: any = db.review;

export const addDoctorReview = async (body: any, userId: any) => {
    const { doctorId, rate } = body;
    return await Review.create({
        createdBy: userId,
        doctorId,
        rate,
    });
};

export const getDoctorReview = async (doctorId: any) => {
    const doctorRatingData = await Review.findAll({
        where: {
            doctorId,
        },
    });
    const {length} = doctorRatingData;
    const doctorRating = doctorRatingData.reduce((avg: any, val: any) => avg + val.rate / length, 0);
    return { doctorTotalRating: doctorRating };
};
