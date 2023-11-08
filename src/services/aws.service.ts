import { unlink } from 'fs/promises';
import db from '../models';

const S3 = require('aws-sdk/clients/s3');
const multer = require('multer');
const fs = require('fs');

const UserDetail: any = db.userDetail;

export const s3 = new S3({
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
});

const storage = multer.diskStorage({
    destination(req: any, file: any, cb: any) {
        cb(null, './uploads');
    },
    filename(req: any, file: any, cb: any) {
        cb(null, file.originalname);
    },
});
export const uploadStorage = multer({ storage });

export const
    deleteFile = async (file: any) => {
        try {
            await unlink(`./uploads/${file.originalname}`);
        } catch (error: any) {
            console.error('there was an error:', error.message);
        }
    };

export const uploadDocument = async (file: any) => {
    const data = await fs.readFileSync(`./uploads/${file.originalname}`);
    const params = {
        Bucket: process.env.AWS_PUBLIC_LINK_BUCKET,
        Key: `healthOk-${new Date().getTime()}.${file.originalname
            .split('.')
            .pop()}`,
        ContentType: file.mimetype,
        Body: data,
    };
    return s3.upload(params).promise();
};

export const uploadImage = async (profilePicture: string, userId: any) => {
    const res = await UserDetail.update(
        {
            profilePicture,
        },
        {
            where: {
                userId,
            },
        }
    );
    return res;
};

export const uploadQuickResponseCodeToS3 = async (
    fileName: string,
    qrCodeBuffer: Buffer
) => {
    const params = {
        Bucket: process.env.AWS_PUBLIC_LINK_BUCKET_QR,
        Key: `${fileName}.png`,
        ContentType: 'image/png',
        Body: qrCodeBuffer,
    };
    return await s3.upload(params).promise();
};

const onboardStorage = multer.diskStorage({
    destination(req: any, file: any, cb: any) {
        cb(null, './uploads');
    },
    filename(req: any, file: any, cb: any) {
        cb(null, `${file.fieldname}-${Date.now()}${file.originalname}`)
    },
});
export const onboardUploadStorage = multer({ storage: onboardStorage });

export const deleteOnboardFile = async (file: any) => {
    try {
        if (fs.existsSync(`./uploads/${file.filename}`)) {
            await unlink(`./uploads/${file.filename}`);
        }
    } catch (error: any) {
        console.error('there was an error:', error.message);
    }
};

export const uploadOnboardDoctorsFilesToS3 = async (file: any) => {
    const data = await fs.readFileSync(`./uploads/${file.filename}`);
    const params = {
        Bucket: process.env.AWS_PUBLIC_LINK_BUCKET_ONBOARD,
        Key: `CherryPe-${new Date().getTime()}.${file.filename
            .split('.')
            .pop()}`,
        ContentType: file.mimetype,
        Body: data,
    };
    return await s3.upload(params).promise();
};

export const uploadBlogsImages = async (files: any) => {
    const allowedExtensions = ['.png', '.jpg', '.jpeg'];

    const uploadPromises: Promise<any>[] = [];
    /* eslint-disable no-restricted-syntax */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    for (const [fileKey, fileArray] of Object.entries(files)) {
        const file = (fileArray as any[])[0];
        /* eslint-disable no-await-in-loop */
        const fileExtension = file.originalname.split('.').pop()?.toLowerCase();
        if (!allowedExtensions.includes(`.${fileExtension}`)) {
            throw new Error('Invalid file type. Only .png, .jpg, or .jpeg files are allowed.');
        }
        const data = await fs.promises.readFile(file.path);
        const params = {
            Bucket: process.env.AWS_PUBLIC_LINK_BUCKET,
            Key: `healthOk-${new Date().getTime()}.${file.originalname.split('.').pop()}`,
            ContentType: file.mimetype,
            Body: data,
        };
        const uploadPromise = s3.upload(params).promise();
        uploadPromises.push(uploadPromise);
    }
    return Promise.all(uploadPromises);
};

export const deleteFiles = async (files: any) => {
    try {
        /* eslint-disable no-restricted-syntax */
        for (const key in files) {
            if (Object.prototype.hasOwnProperty.call(files, key)) {
                const fileArray = files[key];
                /* eslint-disable no-await-in-loop */
                await unlink(`./uploads/${fileArray[0].originalname}`);
            }
        }
    } catch (error: any) {
        console.error('there was an error:', error.message);
    }
};