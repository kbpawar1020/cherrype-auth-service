import { NextFunction, Request, Response } from 'express';
import { getAllTimeSlotsByDoctorId } from '../services/booking-service.service';
import { getGeoLocationByLatitudeAndLongitude, getNearDoctors } from '../services/location.service';

export const handleGetLocation = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { latitude, longitude } = req.query;
        const locationResponse = await getGeoLocationByLatitudeAndLongitude(latitude, longitude);
        res.status(200).json({ data: locationResponse });
    } catch (ex) {
        next(ex);
    }
}

export const handleGetNearDoctorsBasedOnPatientsGeoLocation = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { latitude, longitude } = req.query;
        const data = await getNearDoctors(latitude, longitude);
        const response = await getAllTimeSlotsByDoctorId(req.headers.authorization!)
        const practiceTimeSavedDoctorsResponse = response?.data?.data;

        const doctorsHavePracticeTime: any = [];
        data.forEach((element: any) => {
            const doctor = practiceTimeSavedDoctorsResponse.find((ptsd: any) => ptsd.doctorId === element.userId);
            if (doctor) {
                doctorsHavePracticeTime.push(element);
            }
        });
        res.status(200).json({ data: doctorsHavePracticeTime });
    } catch (ex) {
        next(ex);
    }
}