import express from 'express';
import {
    handleAddDoctorReview,
    handleGetDoctorComment,
    handleGetDoctorRating,
    handleGetDoctorReview,
} from '../controllers/review.controller';

import {
    EMPTY_ROUTE,
    GET_RATING,
    REVIEW_COMMENT,
} from '../shared/constants/url';

const reviewRouter = express.Router();

reviewRouter.post(EMPTY_ROUTE, handleAddDoctorReview);
reviewRouter.get(EMPTY_ROUTE, handleGetDoctorReview);
reviewRouter.get(REVIEW_COMMENT, handleGetDoctorComment);
reviewRouter.get(GET_RATING, handleGetDoctorRating);

export default reviewRouter;
