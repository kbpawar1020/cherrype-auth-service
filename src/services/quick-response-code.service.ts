import db from '../models';
import { BLACK, LIGHT } from '../shared/constants/common-constants';

const qr = require('@loskir/styled-qr-code-node');
const nodeHtmlToImage = require('node-html-to-image')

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
        image: 'https://healthok-public.s3.ap-south-1.amazonaws.com/uploads/healthOk-1675924157170.png',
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

export const qrImage = async (doctorUpiId: string, doctorName: string, doctorId: string) => {
    const qrCodePng = nodeHtmlToImage({
        html: `<!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.4.1/css/bootstrap.min.css">
        <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.1/jquery.min.js"></script>
        <script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.4.1/js/bootstrap.min.js"></script>
        <style>
        body { 
            width: 450px; 
            height: 750px; 
            border-radius: 40px;
        }
            img {
                display: block;
                margin-left: auto;
                margin-right: auto;
                margin-bottom: 10px;
            }
    
            h1 {
                text-align: center;
                font-size: 2.5vw;
                background-color: aliceblue;
                padding: 20px;
                margin-top:30px;
                margin-bottom: 25px;
            }
    
            h2 {
                text-align: center;
                margin-bottom: 30px;
                font-size: 2.5vw;
            }
    
            .grid-container {
                display: grid;
                column-gap: 20px;
                grid-template-columns: auto auto auto auto;
                 margin-top: 30px;
                 margin-bottom: 20px;
            }
    
            .grid-item {
                text-align: center;
                 margin-bottom: 20px;
            }
    
            .card {
                box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
                transition: 0.3s;
                width: 100%;
                height: 100%
                align-items: center;
            }
            .cherrype-logo{
                margin-top: 20px
            }
            .doctor-name {
                text-transform: uppercase;
            }
            .container {
                padding: 2px 16px;
            }
        </style>
    </head>
    
    <body>
        <div class="card" height="100%">
            <div class="container-fluid">
                <div style="display:flex; justify-content: center;">
                    <div>
                        <div style="width:100%;">
                        <img class="cherrype-logo" src="https://healthok-public.s3.ap-south-1.amazonaws.com/uploads/healthOk-1675924124434.png" alt="cherryPe logo" width="180px"> 

                        <h1><b> <div class="doctor-name">DR. ${doctorName}</div></b></h1>

                            <img src = "https://healthok-public.s3.ap-south-1.amazonaws.com/QRCode/QR-${doctorId}.png
                            "width="300px" height="300px" align-item: center>
                       
                                <h4 style=" text-align: center">${doctorUpiId}</h4>

                            <h2><b>Scan and pay with any BHIM UPI app</b></h2>
                                <img src="https://healthok-public.s3.ap-south-1.amazonaws.com/uploads/healthOk-1670500547302.png"
                                    alt="bhim-upi" width="300px">
                        </div>
    
                        <div class="grid-container">
                            <div class="grid-item">
                                <img src="https://healthok-public.s3.ap-south-1.amazonaws.com/uploads/healthOk-1670501065034.png"
                                alt="G-pay" width="70px">
                            </div>
                            <div class="grid-item">
                                <img src="https://healthok-public.s3.ap-south-1.amazonaws.com/uploads/healthOk-1671096961321.png"
                                alt="phone-pe" width="100px">
                            </div>
                            <div class="grid-item">
                                <img src="https://healthok-public.s3.ap-south-1.amazonaws.com/uploads/healthOk-1670500797051.png"
                                alt="paytm" width="70px">
                            </div>
                            <div class="grid-item">
                                <img src="https://healthok-public.s3.ap-south-1.amazonaws.com/uploads/healthOk-1670576238330.png"
                                alt="amazon-pay" width="100px">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
        </div>
        </div>
    </body> 
    </html>`
    }).then((qrCodeImage: any) => {
        const b64 = Buffer.from(qrCodeImage).toString('base64')
        return b64;
    })
    return qrCodePng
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
        image: 'https://healthok-public.s3.ap-south-1.amazonaws.com/uploads/healthOk-1675924157170.png',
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