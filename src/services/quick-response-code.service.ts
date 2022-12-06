import db from '../models';
import { DARK, LIGHT } from '../shared/constants/common-constants';

const QRCode = require('qrcode');

const QuickResponseCode: any = db.quickResponseCode;

const getQRCodeLink = (
    pa: string,
    pn: string,
    cu: string,
    cpReceiverId: string
): string => `upi://pay?pa=${pa}&pn=${pn}&cu=${cu}&cpReceiverId=${cpReceiverId}`;

export const generateQR = async (doctorUpiId: string, doctorName: string, currency: string, doctorId: string) => {
    const qrCodeLink = getQRCodeLink(
        doctorUpiId,
        doctorName,
        currency,
        doctorId
    );

    const qrCode = {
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

    const qrCodeDataUrl = await QRCode.toDataURL(qrCodeLink, qrCode);
    return Buffer.from(
        qrCodeDataUrl.replace(/^data:image\/\w+;base64,/, ''),
        'base64'
    );
}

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
