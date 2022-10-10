var nodemailer = require('nodemailer');

export const sendMail = async (email: string, subject: string, html: string, text: string) => {

    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: 587,
        secure: false, // upgrade later with STARTTLS
        auth: {
            pass: process.env.EMAIL_PASSWORD,
            user: process.env.EMAIL_USER_NAME,
        },
    });

    const info = await transporter.sendMail({
        from: process.env.EMAIL_USER_NAME,
        to: email,
        subject: subject,
        text,
        html
    });


    return true;
}