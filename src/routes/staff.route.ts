import express from 'express';
import {
    getStaffDetails,
    getDoctorDetailsById,
    getDoctorFilterDetails,
    getStaffByDoctorId,
    handleGetRecentDoctorList,
} from '../controllers/staff.controller';
import {
    DOCTOR_ROUTE,
    EMPTY_ROUTE,
    ID_ROUTE,
    SEARCH_ROUTE,
    STAFF_ROUTE,
} from '../shared/constants/url';

const staffRouter = express.Router();

staffRouter.get(SEARCH_ROUTE, getDoctorFilterDetails);
staffRouter.get(EMPTY_ROUTE, getStaffDetails);
staffRouter.get(DOCTOR_ROUTE, handleGetRecentDoctorList)
staffRouter.get(ID_ROUTE, getDoctorDetailsById);
staffRouter.get(STAFF_ROUTE, getStaffByDoctorId);


export default staffRouter;
