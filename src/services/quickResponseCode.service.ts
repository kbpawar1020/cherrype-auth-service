import db from '../models';
import { DARK, LIGHT } from '../shared/constants/common-constants';
import { s3 } from './uploadImage.service';

const QRCode = require('qrcode');

const QuickResponseCode: any = db.quickResponseCode

export const generateQR = async () => {
    const opts = {
        errorCorrectionLevel: 'H',
        type: 'terminal',
        quality: 0.95,
        margin: 1,
        color: {
            DARK,
            LIGHT
        },
    }

    const qrImage = await QRCode.toString([
        { data: 'doctorId', mode: 'byte' },
        { data: 'qrType', mode: 'byte' }
    ])

    const qrImageUrl = await QRCode.toDataURL(qrImage, opts)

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
