import express from 'express';
import { handleGetBannerData, handleGetFAQDetails } from '../controllers/faq.controller';
import { BANNER, EMPTY_ROUTE } from '../shared/constants/url';

const faqRouter = express.Router();

faqRouter.get(EMPTY_ROUTE, handleGetFAQDetails);
faqRouter.get(BANNER, handleGetBannerData);

export default faqRouter;