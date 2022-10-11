import db from '../models';
import { getPasswordHash } from '../shared/utils/auth-utils';

const User: any = db.user;

export const resetPassword = async (body: any) => {
    const { tokenData, password } = body;
    let hashedPassword = '';
    if (password) {
        hashedPassword = await getPasswordHash(password);
    }
    return await User.update(
        {
            password: hashedPassword,
        },
        {
            where: {
                id: tokenData.userId,
            },
        }
    );
};
