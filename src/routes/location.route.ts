import express from "express";
import { handleGetLocation, handleGetNearDoctorsBasedOnPatientsGeoLocation } from "../controllers/location.controller";
import { GEO_LOCATION, NEAR } from "../shared/constants/url";

const locationRouter = express.Router();

locationRouter.get(NEAR, handleGetNearDoctorsBasedOnPatientsGeoLocation);
locationRouter.get(GEO_LOCATION, handleGetLocation);

export default locationRouter;