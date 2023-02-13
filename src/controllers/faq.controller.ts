import { NextFunction, Request, Response } from 'express';
import { bannerDetails } from '../shared/constants/banner-data';
import { faqList } from '../shared/constants/faq';

export const handleGetFAQDetails = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const response = faqList;
        res.status(200).json({ data: response, message: 'FAQ Details' });
    } catch (ex) {
        next(ex);
    }
}

export const handleGetBannerData = (
    req: Request,
    res: Response,
    next: NextFunction) => {
    try {
        const response = bannerDetails;
        res.status(200).json({ data: response, message: "Banner details" });
    }
    catch (ex) {
        next(ex);
    }
} 