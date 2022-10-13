import { NextFunction, Request, Response } from 'express';
import { deleteFile, uploadDocument } from '../services/uploadImage.service';

export const uploadFile = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        // const imagePath: any = [];
        // const { file } = req;
        // const data = await uploadDocument(file);
        // await deleteFile(file);
        // imagePath.push(data.Key)
        // res.send({ imagePath });
    } catch (ex) {
        next(ex);
    }
}
