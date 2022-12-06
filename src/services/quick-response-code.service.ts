import db from '../models';
import { BLACK, LIGHT } from '../shared/constants/common-constants';

const QRCode = require('qrcode');

const QuickResponseCode: any = db.quickResponseCode;

const getQRCodeLink = (
  pa: string,
  pn: string,
  cu: string,
  cpReceiverId: string
): string => {
  return `upi://pay?pa=${pa}&pn=${pn}&cu=${cu}&cpReceiverId=${cpReceiverId}`;
};

export const generateQR = async (doctorUpiId: string, doctorName: string, currency: string, doctorId: string) => {
  const qrCodeLink = getQRCodeLink(
    doctorUpiId,
    doctorName,
    currency,
    doctorId
  );

  const qrCode = ({
    width: 300,
    height: 300,
    type: 'svg',
    data: encodeURI(qrCodeLink),
    image:
      'https://avatars.githubusercontent.com/u/113926052?s=400&u=5c32b174c077ca4bfa692808bdb17f26b2dd3243&v=4',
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
