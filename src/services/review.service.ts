import { Sequelize } from 'sequelize-typescript';
import db from '../models';
import { getUserDetailsByUserIds } from './user.service';

const Review: any = db.review;
export const addDoctorReview = async (body: any, userId: any) => {
    const { doctorId, rate, reviewComment } = body;
    let returnMessage;
    const reviewData = await Review.findOne({
        where: {
            createdBy: userId,
            deleted: false,
        },
        attributes: ['doctorId'],
    });
    if (!reviewData) {
        await Review.create({
            createdBy: userId,
            doctorId,
            rate,
            reviewComment,
        });
        returnMessage = { message: 'Review added successfully' };
    }
    if (reviewData && reviewData.doctorId === doctorId) {
        await Review.update(
            {
                createdBy: userId,
                doctorId,
                rate,
                reviewComment,
            },
            {
                where: {
                    createdBy: userId,
                    doctorId,
                },
            }
        );
        returnMessage = { message: 'Review update successfully' };
    }
    if (reviewData && reviewData.doctorId !== doctorId) {
        await Review.create({
            createdBy: userId,
            doctorId,
            rate,
            reviewComment,
        });
        returnMessage = { message: 'Review added successfully' };
    }
    return { returnMessage };
};

export const getDoctorTotalRating = async (doctorId: any) =>
    await Review.findOne({
        where: {
            doctorId,
        },
        attributes: [[Sequelize.fn('AVG', Sequelize.col('rate')), 'avgRating']],
        raw: true,
    });

export const getDoctorRatingByUserId = async (doctorId: any, userId: any) =>
    await Review.findOne({
        where: {
            doctorId,
            createdBy: userId,
        },
        raw: true,
    });

export const getPatientReviewByDoctorId = async (
    doctorId: any,
    pageSize: number,
    pageNumber: number
) => {
    const offset = (pageNumber - 1) * pageSize;
    const response = await Review.findAndCountAll({
        order: [['createdAt', 'DESC']],
        where: {
            doctorId: "cbe47693-7227-42b2-bacd-32bacc616daf",
            deleted: false,
        },
        offset,
        limit: pageSize,
    });
    const doctorRatingData = response?.rows
    const requestData = [];
    for (let i = 0; i < doctorRatingData.length; i++) {
        if (doctorRatingData[i]?.createdBy != null) {
            requestData.push(doctorRatingData[i]?.createdBy);
        }
    }
    const userListResponse = await getUserDetailsByUserIds(requestData);
    const userList: any[] = userListResponse;
    const data = [];
    for (let i = 0; i < doctorRatingData.length; i++) {
        const appointment = JSON.parse(JSON.stringify(doctorRatingData[i]));
        if (appointment?.createdBy != null) {
            appointment.user = userList.find(
                (u: any) => u.id === appointment.createdBy
            );
        }
        data.push(appointment);
    }
    return { count: response.count, doctorRatingData: data };
};

export const getAllPatientCommentByDoctorId = async (
    doctorId: any,
    pageSize: number,
    pageNumber: number
) => {
    const offset = (pageNumber - 1) * pageSize;
    const doctorRatingData = await Review.findAll({
        order: [['createdAt', 'DESC']],
        where: {
            doctorId,
        },
        offset,
        limit: pageSize,
    });
    const requestData = [];
    for (let i = 0; i < doctorRatingData.length; i++) {
        if (doctorRatingData[i]?.createdBy != null) {
            requestData.push(doctorRatingData[i]?.createdBy);
        }
    }
    const userListResponse = await getUserDetailsByUserIds(requestData);
    const userList: any[] = userListResponse;
    const data = [];
    for (let i = 0; i < doctorRatingData.length; i++) {
        const appointment = JSON.parse(JSON.stringify(doctorRatingData[i]));
        if (appointment?.createdBy != null) {
            appointment.user = userList.find(
                (u: any) => u.id === appointment.createdBy
            );
        }
        data.push(appointment);
    }
    return { doctorRatingData: data };
};
