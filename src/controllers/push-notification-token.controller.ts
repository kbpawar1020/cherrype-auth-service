import { NextFunction, Request, Response } from 'express';
import { addUpdatePushNotification } from '../services/push-notification-token.service';

export const handleAddUpdateNotificationToken = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { userId } = req.body;
        const { token } = req.body;
        const { deviceId } = req.body;
        const pushNotification = await addUpdatePushNotification(userId, token, deviceId);
        res.status(200).json({ data: pushNotification });
    } catch (ex) {
        next(ex);
    }
}

