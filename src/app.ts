import express from 'express';
import cors from 'cors';
import passport from 'passport';
import path from 'path';
import { BASE_ROUTES, BASE_URL } from './shared/constants/url';
import healthCheckRouter from './routes/health-check.route';
import authRouter from './routes/auth.route';
import userRouter from './routes/user.route';
import staffRouter from './routes/staff.route';
import roleRouter from './routes/role.route';
import uploadImageRouter from './routes/uploadImage.route';
import reviewRouter from './routes/review.route';
import websiteRouter from './routes/website.route';
import onboardDoctorRouter from './routes/on-board.route';
import onboardDataRouter from './routes/onboard-data.route';
import pushNotificationRouter from './routes/push-notification-token.route';
import { updateWeeklyKycReminder } from './cron/cron-function'
import feedbackRouter from './routes/feedback.route';
import doctorHospitalRouter from './routes/doctor-hospital.route';
import doctorRouter from './routes/doctor.route';
import locationRouter from './routes/location.route';
import testimonialRouter from './routes/testimonial.route';
import faqRouter from './routes/faq.route';

const {
    verifyAuth,
    errorHandler,
    jwtStrategy,
} = require('express-typescript-common');
const es6Renderer = require('express-es6-template-engine');

const app = express();

const corsOptions = {
    origin: '*',
};
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'views')));
app.engine('html', es6Renderer);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'html');
passport.use(jwtStrategy);
app.use(passport.initialize());

app.get(BASE_URL, (req: any, res: any) => {
    res.json({ message: 'Welcome!' });
});

app.use(BASE_ROUTES.HEALTH_CHECK, healthCheckRouter);
app.use(BASE_ROUTES.AUTH, authRouter);
app.use(BASE_ROUTES.USERS, verifyAuth, userRouter);
app.use(BASE_ROUTES.STAFF, verifyAuth, staffRouter);
app.use(BASE_ROUTES.REVIEW, verifyAuth, reviewRouter);
app.use(BASE_ROUTES.ROLE, roleRouter);
app.use(BASE_ROUTES.UPLOAD, uploadImageRouter);
app.use(BASE_ROUTES.WEBSITE, websiteRouter);

app.use(BASE_ROUTES.ONBOARD, onboardDoctorRouter);
app.use(BASE_ROUTES.ONBOARD_DATA, verifyAuth, onboardDataRouter);
app.use(BASE_ROUTES.PUSH_NOTIFICATION, pushNotificationRouter);
app.use(BASE_ROUTES.FEEDBACK, feedbackRouter);
app.use(BASE_ROUTES.DOCTOR_HOSPITAL, doctorHospitalRouter)
app.use(BASE_ROUTES.DOCTOR, verifyAuth, doctorRouter);
app.use(BASE_ROUTES.LOCATION, verifyAuth, locationRouter);
app.use(BASE_ROUTES.TESTIMONIAL, testimonialRouter);
app.use(BASE_ROUTES.FAQ, faqRouter);

app.use(errorHandler);

updateWeeklyKycReminder();

export { app };
