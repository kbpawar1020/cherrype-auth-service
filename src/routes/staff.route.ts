import express from 'express';
import {
    getStaffDetails,
    getDoctorDetailsById,
    getDoctorFilterDetails,
    getStaffByDoctorId,
} from '../controllers/staff.controller';
import {
    EMPTY_ROUTE,
    ID_ROUTE,
    SEARCH_ROUTE,
    STAFF_ROUTE,
    TOP_FIVE_RATED_ROUTE,
} from '../shared/constants/url';

const staffRouter = express.Router();

staffRouter.get(SEARCH_ROUTE, getDoctorFilterDetails);
staffRouter.get(EMPTY_ROUTE, getStaffDetails);
staffRouter.get(ID_ROUTE, getDoctorDetailsById);
staffRouter.get(STAFF_ROUTE, getStaffByDoctorId);

export default staffRouter;
