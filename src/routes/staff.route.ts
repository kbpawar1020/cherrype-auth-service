import express from 'express';
import {
    getDoctorDetails,
    getDoctorDetailsById,
    getDoctorFilterDetails,
} from '../controllers/staff.controller';
import { EMPTY_ROUTE, ID_ROUTE, SEARCH_ROUTE } from '../shared/constants/url';

const staffRouter = express.Router();

staffRouter.get(SEARCH_ROUTE, getDoctorFilterDetails);
staffRouter.get(EMPTY_ROUTE, getDoctorDetails);
staffRouter.get(ID_ROUTE, getDoctorDetailsById);

export default staffRouter;
