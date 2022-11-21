import db from '../models/index';
import { getPushNotificationToken, sendPushNotification } from '../services/push-notification-token.service';
import { PATIENT } from '../shared/constants/common-constants';

const cron = require('node-cron');

const User: any = db.user;
const UserDetail: any = db.userDetail;

export const updateWeeklyKycReminder = async (
) => {
    let message;
    cron.schedule(`0 9 * * 1`, async () => {
        const user = await User.findAll({
            where: { typeOfUser: PATIENT },
            include: [
                {
                    model: UserDetail,
                    where: { isKycCompleted: false, deleted: false }
                }
            ]
        })
        const title = 'Update KYC Reminder.'
        const body = 'Dear User! You still have not completed your KYC. Please complete it to get hassle free and immediate loan from lenders.'
        user.forEach(async (element: any) => {
            const token = await getPushNotificationToken(element.id)
            if (!token === null) {
                sendPushNotification(token.token, title, body)
            }
            message = "Token does not match";
        });
    })
    return message;
}
