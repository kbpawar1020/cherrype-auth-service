import { NextFunction, Request, Response } from 'express';
import {
    deleteFile,
    uploadDocument,
    uploadImage,
} from '../services/uploadImage.service';

export const uploadFile = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.params.id;
        const { file } = req;
        const data = await uploadDocument(file);
        await deleteFile(file);
        await uploadImage(data.Location, userId);
        res.send({ fileName: data?.Key || data?.key });
    } catch (ex) {
        next(ex);
    }
};
