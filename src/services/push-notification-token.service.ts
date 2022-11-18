import { admin } from '../services/firebase-config'
import db from '../models';

const PushNotification: any = db.pushNotification;

export const addUpdatePushNotification = async (userId: string, token: string, deviceId: string, platform: string, appType: string) => {
    let message;
    const pushNotification = await PushNotification.findOne({ where: { userId } });
    if (!pushNotification) {
        await PushNotification.create({
            userId,
            token,
            deviceId,
            platform,
            appType,
        });
        message = 'Push Notification Token Added Successfully';
    }

    if (pushNotification) {
        await PushNotification.update({
            token,
            deviceId,
            platform,
            appType
        },
            {
                where: {
                    userId
                }
            });
        message = 'Push Notification Token Updated Successfully';
    }
    return message;
}

export const getPushNotificationToken = async (userId: any) => await PushNotification.findOne({
    where: {
        userId
    }
})

export const sendPushNotification = async (token: any, title: any, body: any) => {
    try {
        const message = {
            notification: {
                title,
                body,
            },
            token
        };
        await admin.messaging().send(message);
        return true;
    } catch (error) {
        return false;
    }
} 