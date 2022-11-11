import { NextFunction, Request, Response } from 'express';
import {
    deleteFile,
    deleteOnboardFile,
    uploadDocument,
    uploadImage,
    uploadOnboardDoctorsFilesToS3,
} from '../services/aws.service';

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

export const onboardUploadFile = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const imagepath: any = [];
        const files: any = req.files ?? [];
        console.log("files", files);

        /* eslint-disable no-await-in-loop */
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            console.log("file", file);
            const data = await uploadOnboardDoctorsFilesToS3(file);
            await deleteOnboardFile(file);
            imagepath.push(data.key)
        }
        res.send(200).json({ imagepath })
    } catch (ex) {
        next(ex);
    }
};