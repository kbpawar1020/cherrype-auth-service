import { NextFunction, Request, Response } from 'express';
import { getAllTimeSlots } from '../services/booking-service.service';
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
        const { latitude, longitude, kilometers } = req.query;
        const data = await getNearDoctors(latitude, longitude, kilometers || 25);
        const response = await getAllTimeSlots(req.headers.authorization!)
        const practiceTimeSavedDoctorsResponse = response?.data?.data;

        const doctorsHavePracticeTime: any = [];
        data.forEach((element: any) => {
            const doctor = practiceTimeSavedDoctorsResponse.find((ptsd: any) => ptsd.doctorId === element.id);
            if (doctor) {
                doctorsHavePracticeTime.push(element);
            }
        });
        res.status(200).json({ data: doctorsHavePracticeTime });
    } catch (ex) {
        next(ex);
    }
}