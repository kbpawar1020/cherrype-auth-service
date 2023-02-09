import express from 'express';
import { handleCreateTestimonial, handleGetTestimonial, handleUpdateTestimonialById } from '../controllers/testimonial.controller';
import { EMPTY_ROUTE, ID_ROUTE } from '../shared/constants/url';

const testimonialRouter = express.Router();

testimonialRouter.post(EMPTY_ROUTE, handleCreateTestimonial);
testimonialRouter.get(EMPTY_ROUTE, handleGetTestimonial);
testimonialRouter.put(ID_ROUTE, handleUpdateTestimonialById);

export default testimonialRouter;