import express from 'express';
import {
    handleAddDoctorReview,
    handleGetDoctorReview,
} from '../controllers/review.controller';

import { EMPTY_ROUTE } from '../shared/constants/url';

const reviewRouter = express.Router();

reviewRouter.post(EMPTY_ROUTE, handleAddDoctorReview);
reviewRouter.get(EMPTY_ROUTE, handleGetDoctorReview);
// reviewRouter.get(EMPTY_ROUTE, handleGetDoctorReview);

export default reviewRouter;
