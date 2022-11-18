import { NextFunction, Request, Response } from 'express';
import { addUpdatePushNotification, getPushNotificationToken } from '../services/push-notification-token.service';

export const handleAddUpdateNotificationToken = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { userId, token, deviceId, platform, appType } = req.body;
        const pushNotification = await addUpdatePushNotification(userId, token, deviceId, platform, appType);
        res.status(200).json({ data: pushNotification });
    } catch (ex) {
        next(ex);
    }
}

export const handleGetPushNotificationToken = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { userId } = req.body;
        const pushNotificationToken = await getPushNotificationToken(userId)
        res.status(200).json({ data: pushNotificationToken });
    } catch (ex) {
        next(ex);
    }
}
