import express from 'express';
import { getDoctorDeatils, getDoctorFilterDetails } from '../controllers/staff.controller';
import { EMPTY_ROUTE, ID_ROUTE, SEARCH_ROUTE } from '../shared/constants/url';

const staffRouter = express.Router();

 staffRouter.get(SEARCH_ROUTE, getDoctorFilterDetails);
 staffRouter.get(EMPTY_ROUTE, getDoctorDeatils)

export default staffRouter;
