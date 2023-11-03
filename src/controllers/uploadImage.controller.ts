import { NextFunction, Request, Response } from 'express';
import {
    deleteFile,
    deleteFiles,
    deleteOnboardFile,
    uploadBlogsImages,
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

export const uploadBlogFiles = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const files = req.files;
        const result = await uploadBlogsImages(files);
        const response = result.map((item) => {
            return { fileName: item.Key || item.key };
        });
        await deleteFiles(files);
        res.send(response);
    } catch (ex) {
        next(ex);
    }
};

export const onboardUploadFile = async (
    req: Request,
) => {
    try {
        const imagepath: any = {
            accountFilePath: '',
            ifscFilePath: '',
            panCardFilePath: '',
            registrationFilePath: '',
            shopActFilePath: ''
        };
        const files: any = req.files ?? [];

        if (files.accountFile && files?.accountFile?.length > 0) {
            const accountFilePath = await uploadOnboardDoctorsFilesToS3(files.accountFile[0]);
            await deleteOnboardFile(files.accountFile[0]);
            imagepath.accountFilePath = accountFilePath.Location;

        }
        if (files.ifscFile && files?.ifscFile?.length > 0) {
            const ifscFilePath = await uploadOnboardDoctorsFilesToS3(files.ifscFile[0]);
            await deleteOnboardFile(files.ifscFile[0]);
            imagepath.ifscFilePath = ifscFilePath.Location;
        }
        if (files.panCardFile && files?.panCardFile?.length > 0) {
            const panCardFilePath = await uploadOnboardDoctorsFilesToS3(files.panCardFile[0]);
            await deleteOnboardFile(files.panCardFile[0]);
            imagepath.panCardFilePath = panCardFilePath?.Location;
        }
        if (files.registrationFile && files?.registrationFile?.length > 0) {
            const registrationFilePath = await uploadOnboardDoctorsFilesToS3(files.registrationFile[0]);
            await deleteOnboardFile(files.registrationFile[0]);
            imagepath.registrationFilePath = registrationFilePath?.Location;
        }
        if (files.shopActFile && files?.shopActFile?.length > 0) {
            const shopActFilePath = await uploadOnboardDoctorsFilesToS3(files.shopActFile[0]);
            await deleteOnboardFile(files.shopActFile[0]);
            imagepath.shopActFilePath = shopActFilePath?.Location;
        }
        return imagepath;
    } catch (ex) {
        return ex;
    }
};