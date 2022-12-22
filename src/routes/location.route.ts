import express from "express";
import { handleGetLocation } from "../controllers/location.controller";
import { EMPTY_ROUTE } from "../shared/constants/url";

const locationRouter = express.Router();

locationRouter.get(EMPTY_ROUTE, handleGetLocation);
export default locationRouter;