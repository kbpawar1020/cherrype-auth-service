import db from '../models';

const QRCode = require('qrcode');
const S3 = require('aws-sdk/clients/s3');

const s3 = new S3({
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
});

const QuickResponseCode: any = db.quickResponseCode

export const generateQR = async () => {
    const opts = {
        errorCorrectionLevel: 'H',
        type: 'terminal',
        quality: 0.95,
        margin: 1,
        color: {
            dark: '#208698',
            light: '#FFF',
        },
    }

    const qrImage = await QRCode.toString([
        { data: 'doctorId', mode: 'byte' },
        { data: 'qrType', mode: 'byte' }
    ])

    const qrImageUrl = await QRCode.toDataURL(`qrImage`, opts)

    const qrCodeBuffer = Buffer.from(qrImageUrl.replace(/^data:image\/\w+;base64,/, ""), 'base64')

    const params = {
        Bucket: process.env.AWS_PUBLIC_LINK_BUCKET_QR,
        Key: `QR-${new Date().getTime()}.png`,
        ContentType: "image/png",
        Body: qrCodeBuffer,
    };
    return await s3.upload(params).promise()
}

export const addQuickResponseCode = async (qrCodeLink: any, body: any) => {
    const { doctorId, qrType } = body
    const res = await QuickResponseCode.create(
        {
            doctorId,
            qrCodeLink,
            qrType
        }
    )
    return res;
}
