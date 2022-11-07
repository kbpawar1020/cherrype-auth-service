import db from '../models';

const OnboardDoctorModel: any = db.onboardDoctor;

export const getOnboardDoctorList = async () => {
    const onBoardList = await OnboardDoctorModel.findAll({
        order: [['createdAt', 'DESC']],
        where: {
            deleted: false
        }
    });
    return onBoardList;
}
