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
        const accountFilePath = await uploadOnboardDoctorsFilesToS3(files.accountFile[0]);
        await deleteOnboardFile(files.accountFile[0]);
        imagepath.push({ accountFilePath: accountFilePath.Location });

        const ifscFilePath = await uploadOnboardDoctorsFilesToS3(files.ifscFile[0]);
        await deleteOnboardFile(files.ifscFile[0]);
        imagepath.push({ ifscFilePath: ifscFilePath.Location });

        const panCardFilePath = await uploadOnboardDoctorsFilesToS3(files.panCardFile[0]);
        await deleteOnboardFile(files.panCardFile[0]);
        imagepath.push({ panCardFilePath: panCardFilePath.Location });

        const registrationFilePath = await uploadOnboardDoctorsFilesToS3(files.registrationFile[0]);
        await deleteOnboardFile(files.registrationFile[0]);
        imagepath.push({ registrationFilePath: registrationFilePath.Location });

        const shopActFilePath = await uploadOnboardDoctorsFilesToS3(files.shopActFile[0]);
        await deleteOnboardFile(files.shopActFile[0]);
        imagepath.push({ shopActFilePath: shopActFilePath.Location });

        return imagepath;
        // res.send(200).json({ imagepath })
    } catch (ex) {
        next(ex);
    }
};