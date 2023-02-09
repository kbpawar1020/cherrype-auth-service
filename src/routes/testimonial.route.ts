import express from 'express';
import { handleCreateTestimonial, handleGetTestimonial } from '../controllers/testimonial.controller';
import { EMPTY_ROUTE } from '../shared/constants/url';

const testimonialRouter = express.Router();

testimonialRouter.post(EMPTY_ROUTE, handleCreateTestimonial);
testimonialRouter.get(EMPTY_ROUTE, handleGetTestimonial);

export default testimonialRouter;