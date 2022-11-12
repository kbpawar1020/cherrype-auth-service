import express from 'express';
import { handleAddUpdateNotificationToken } from '../controllers/push-notification-token.controller';
import { EMPTY_ROUTE } from '../shared/constants/url';

const pushNotificationRouter = express.Router();

pushNotificationRouter.post(EMPTY_ROUTE, handleAddUpdateNotificationToken);

export default pushNotificationRouter;
