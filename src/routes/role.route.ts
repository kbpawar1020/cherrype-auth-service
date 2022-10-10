import express from 'express';
import { handleGetRoles } from '../controllers/role.controller';
import { EMPTY_ROUTE } from '../shared/constants/url';

const roleRouter = express.Router();

roleRouter.get(EMPTY_ROUTE, handleGetRoles);

export default roleRouter;
