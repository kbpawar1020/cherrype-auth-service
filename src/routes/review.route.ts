import express from 'express';
import {
    handleAddDoctorReview,
    handleGetDoctorComment,
    handleGetDoctorReview,
} from '../controllers/review.controller';

import { EMPTY_ROUTE, REVIEW_COMMENT } from '../shared/constants/url';

const reviewRouter = express.Router();

reviewRouter.post(EMPTY_ROUTE, handleAddDoctorReview);
reviewRouter.get(EMPTY_ROUTE, handleGetDoctorReview);
reviewRouter.get(REVIEW_COMMENT, handleGetDoctorComment);

export default reviewRouter;
