import db from '../models';

const OnboardDoctorModel: any = db.onboardDoctor;

export const getOnboardDoctorList = async (
    pageSize: number,
    pageNumber: number
) => {
    const offset = (pageNumber - 1) * pageSize;
    const onBoardList = await OnboardDoctorModel.findAndCountAll({
        order: [['createdAt', 'DESC']],
        where: {
            deleted: false,
        },
        offset,
        limit: pageSize,
    });
    return onBoardList;
}

export const getOnboardDetailsById = async (id: any) =>
    await OnboardDoctorModel.findOne({
        where: {
            id
        }
    })
