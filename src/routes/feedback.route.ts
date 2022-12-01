import express from 'express';
import { handleCreateFeedback } from '../controllers/feedback.controller';
import { EMPTY_ROUTE } from '../shared/constants/url';

const feedbackRouter = express.Router();

feedbackRouter.post(EMPTY_ROUTE, handleCreateFeedback)

export default feedbackRouter;
