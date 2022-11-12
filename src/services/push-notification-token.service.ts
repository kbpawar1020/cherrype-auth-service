import db from '../models';

const PushNotification: any = db.pushNotification;

export const addUpdatePushNotification = async (userId: any, token: any, deviceId: any) => {
    let message;
    const pushNotification = await PushNotification.findOne({ where: { userId } });
    let data;
    if (!pushNotification) {
        data = await PushNotification.create({
            userId,
            token,
            deviceId
        });
        message = 'PushNotification Added Successfully';
    }

    if (pushNotification) {
        data = await PushNotification.update({
            userId,
            token,
            deviceId
        },
            {
                where: {
                    userId
                }
            });
        message = 'PushNotification Updated Successfully';
    }
    return message;
}

