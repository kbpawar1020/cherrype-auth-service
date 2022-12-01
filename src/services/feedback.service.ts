import db from '../models';

const Feedback: any = db.feedback;

export const createFeedback = async (body: any) => {
    const { userId, feedbackTitle, feedbackDescription, feedbackDate } = body;
    await Feedback.create({
        userId,
        feedbackTitle,
        feedbackDescription,
        feedbackDate,
        status: false
    })
}