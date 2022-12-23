import { DOCTOR } from "../shared/constants/common-constants";
import { getRoleByName } from "./role.service";
import db from '../models';

const User: any = db.user;
const UserDetail: any = db.userDetail;
const Staff: any = db.staff;
const Doctor: any = db.doctor;

export const getAllDoctors = async (
    pageSize: number,
    pageNumber: number) => {
    const offset = (pageNumber - 1) * pageSize;
    const role = await getRoleByName(DOCTOR);
    const roleId = role?.id;
    const doctors = User.findAndCountAll(
        {
            where: { roleId },
            order: [['createdAt', 'DESC']],
            deleted: false,
            include: [
                {
                    model: Doctor,
                },
                {
                    model: UserDetail,
                },
                {
                    model: Staff
                },
            ],
            offset,
            limit: pageSize,
        },
    );
    return doctors;
}