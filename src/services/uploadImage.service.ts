import AWS from 'aws-sdk';
import { unlink } from 'fs/promises';

const multer = require('multer');

const fs = require('fs');

const s3 = new AWS.S3({
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});


const storage = multer.diskStorage({
    destination (req: any, file: any, cb: any) {
        cb(null, './uploads')
    },
    filename (req: any, file: any, cb: any) {
        cb(null, file.originalname)
    }
})
export const uploadStorage = multer({ storage });

// export const deleteFile = async (file: any) => {
//     try {
//         await unlink(`./uploads/${file.originalname}`);
//     } catch (error: any) {
//         console.error('there was an error:', error.message);
//     }
// }

export const uploadDocument = async (file: any) => {

    const data = await fs.readFileSync(`./uploads/${file.originalname}`);
    const params = {
        Bucket: process.env.AWS_PUBLIC_LINK_BUCKET,
        Key: `healthOk-${new Date().getTime()}.${file.originalname.split('.').pop()}`,
        ContentType: "image/jpeg",
        ACL: "public-read",
        Body: data,
    };
    return s3.upload(params).promise();

    // const upload = await s3
    // .upload({
    //   Bucket: "photonet",
    //   Key: fileName,
    //   Body: buffer,
    //   ACL: "public-read",
    //   ContentType: "image/jpeg",
    // })
    // .promise();

}
