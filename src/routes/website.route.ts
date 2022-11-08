import express from 'express';
import { handleCreateEnquiry } from '../controllers/website.controller';
import { EMPTY_ROUTE } from '../shared/constants/url';

const websiteRouter = express.Router();

websiteRouter.get(EMPTY_ROUTE, handleCreateEnquiry);

export default websiteRouter;
