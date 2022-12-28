import { NextFunction, Request, Response } from 'express';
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
        const nearDoctorsToYouResponse = await getNearDoctors(latitude, longitude);
        res.status(200).json({ data: nearDoctorsToYouResponse });

    } catch (ex) {
        next(ex);
    }
}