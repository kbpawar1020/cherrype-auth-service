import db from '../models';
import { DARK, LIGHT } from '../shared/constants/common-constants';

const QRCode = require('qrcode');

const QuickResponseCode: any = db.quickResponseCode;

export const generateQR = async (dataToEncode: any) => {
    const opts = {
        errorCorrectionLevel: 'H',
        type: 'terminal',
        quality: 1,
        scale: 25,
        margin: 2,
        color: {
            DARK,
            LIGHT,
        },
    };
    const qrCodeDataUrl = await QRCode.toDataURL(dataToEncode, opts);
    return Buffer.from(
        qrCodeDataUrl.replace(/^data:image\/\w+;base64,/, ''),
        'base64'
    );
};

export const addQuickResponseCode = async (
    qrCodeLink: any,
    doctorId: any,
    qrType: any
) => {
    const res = await QuickResponseCode.create({
        doctorId,
        qrCodeLink,
        qrType,
    });
    return res;
};
