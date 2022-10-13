import { Op } from 'sequelize/types';
import db from '../models';
import { getUserDetailsByUserIds } from './user.service';

const Review: any = db.review;
const User: any = db.user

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
            doctorId: "0709ee42-350d-40d0-8040-875701a98d6e",
        },
    });
    const { length } = doctorRatingData;
    const doctorRating = doctorRatingData.reduce((avg: any, val: any) => avg + val.rate / length, 0);
    return { doctorTotalRating: doctorRating };
};

export const getPatientReviewByDoctorId = async (doctorId: any) => {

    try {
        const doctorRatingData = await Review.findAll({
            where: {
                doctorId: "0709ee42-350d-40d0-8040-875701a98d6e",
            },
        });
        const requestData = [];
        for (let i = 0; i < doctorRatingData.length; i++) {

            if (
                doctorRatingData[i]?.createdBy != null
            ) {
                requestData.push(doctorRatingData[i]?.createdBy);
            }
        }


        const userListResponse = await getUserDetailsByUserIds(
            requestData
        );
        const userList: any[] = userListResponse;
        const data = [];
        for (let i = 0; i < doctorRatingData.length; i++) {
            const appointment = JSON.parse(
                JSON.stringify(doctorRatingData[i])
            );
            if (
                appointment?.createdBy != null
            ) {
                appointment.user = userList.find(
                    (u: any) => u.id === appointment.createdBy
                );
            }
            data.push(appointment);
        }
        return { doctorRatingData: data };

    } catch (error) {
        return { doctorRatingData: error };
    }
};
