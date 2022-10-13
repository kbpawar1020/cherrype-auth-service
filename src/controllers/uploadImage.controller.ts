import { NextFunction, Request, Response } from 'express';
import { deleteFile, uploadDocument } from '../services/uploadImage.service';

export const uploadFile = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const imagepath: any = [];
        const { file } = req;
        const data = await uploadDocument(file);
        await deleteFile(file);
        imagepath.push(data.Key)
        res.send({ imagepath });
    } catch (ex) {
        next(ex);
    }
}
