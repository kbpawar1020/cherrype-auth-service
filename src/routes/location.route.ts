import express from "express";
import { handleGetLocation, handleGetNearDoctorsBasedOnPatientsGeoLocation } from "../controllers/location.controller";
import { EMPTY_ROUTE, NEAR } from "../shared/constants/url";

const locationRouter = express.Router();

locationRouter.get(EMPTY_ROUTE, handleGetLocation);
locationRouter.get(NEAR, handleGetNearDoctorsBasedOnPatientsGeoLocation);

export default locationRouter;