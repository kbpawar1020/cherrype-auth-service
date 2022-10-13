import { NextFunction, Request, Response } from 'express';
import { uploadDocument } from '../services/uploadImage.service';

export const uploadFile = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        //const imagepath: any = [];
        const {file} = req;
        const data = await uploadDocument(file);
        // await deleteFile(file);
        // imagepath.push(data.Key)
        res.send({ data });
    } catch (ex) {
        next(ex);
    }
}
