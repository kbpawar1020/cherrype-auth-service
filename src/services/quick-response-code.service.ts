import db from '../models';
import { BLACK, LIGHT } from '../shared/constants/common-constants';

const qr = require('@loskir/styled-qr-code-node');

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

    const qrCode = new qr.QRCodeCanvas({
        width: 300,
        height: 300,
        data: encodeURI(qrCodeLink),
        image: 'https://healthok-public.s3.ap-south-1.amazonaws.com/uploads/healthOk-1670402074755.png',
        dotsOptions: {
            color: BLACK,
            type: 'rounded',
        },
        backgroundOptions: {
            color: LIGHT,
        },
        imageOptions: {
            crossOrigin: 'anonymous',
            margin: 10,
            imageSize: 0.4,
        },
        cornersDotOptions: {
            color: BLACK,
        },
    });
    return await qrCode.toBuffer("png");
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

const getRegenerateQRCodeLink = (
    pa: string,
    pn: string,
    cu: string,
    cpReceiverId: string
): string => `upi://pay?pa=${pa}&pn=${pn}&cu=${cu}&cpReceiverId=${cpReceiverId}`;

export const regenerateQR = async (doctorUpiId: string, doctorName: string, currency: string, doctorId: string) => {
    const qrCodeLink = getRegenerateQRCodeLink(
        doctorUpiId,
        doctorName,
        currency,
        doctorId
    );

    const qrCode = new qr.QRCodeCanvas({
        width: 300,
        height: 300,
        data: encodeURI(qrCodeLink),
        image: 'https://healthok-public.s3.ap-south-1.amazonaws.com/uploads/healthOk-1670402074755.png',
        dotsOptions: {
            color: BLACK,
            type: 'rounded',
        },
        backgroundOptions: {
            color: LIGHT,
        },
        imageOptions: {
            crossOrigin: 'anonymous',
            margin: 10,
            imageSize: 0.4,
        },
        cornersDotOptions: {
            color: BLACK,
        },
    });
    return await qrCode.toBuffer("png");
}

export const updateRegenerateQuickResponseCode = async (
    qrCodeLink: any,
    doctorId: any,
    qrType: any
) => {
    const res = await QuickResponseCode.update({
        doctorId,
        qrCodeLink,
        qrType,
    },
    {
        where: {
            id: doctorId
        }
    }
    );
    return res;
};
