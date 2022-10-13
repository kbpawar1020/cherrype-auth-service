import express from 'express';
import { handleAddDoctorReview } from '../controllers/review.controller';

import {
    EMPTY_ROUTE
} from '../shared/constants/url';

const reviewRouter = express.Router();

reviewRouter.post(EMPTY_ROUTE, handleAddDoctorReview);

export default reviewRouter;