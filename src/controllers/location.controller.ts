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
        let data: any = [];
        const { latitude, longitude, kilometers } = req.query;
        data = await getNearDoctors(latitude, longitude, kilometers || 25);
        if (data.length == 0) {
            data = await getNearDoctors(latitude, longitude, false);
        }
        res.status(200).json({ data });
    } catch (ex) {
        next(ex);
    }
}