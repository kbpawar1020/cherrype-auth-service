import express from 'express';
import { handleCreateEnquiry, handleSubscribe } from '../controllers/website.controller';
import { EMPTY_ROUTE, SUBSCRIBE_ROUTE } from '../shared/constants/url';

const websiteRouter = express.Router();

websiteRouter.post(EMPTY_ROUTE, handleCreateEnquiry);
websiteRouter.post(SUBSCRIBE_ROUTE, handleSubscribe)
export default websiteRouter;
