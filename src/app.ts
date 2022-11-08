import express from 'express';
import cors from 'cors';
import passport from 'passport';
import { BASE_ROUTES, BASE_URL } from './shared/constants/url';
import healthCheckRouter from './routes/health-check.route';
import authRouter from './routes/auth.route';
import userRouter from './routes/user.route';
import staffRouter from './routes/staff.route';
import roleRouter from './routes/role.route';
import uploadImageRouter from './routes/uploadImage.route';
import reviewRouter from './routes/review.route';
import websiteRouter from './routes/website.route';

const {
    verifyAuth,
    errorHandler,
    jwtStrategy,
} = require('express-typescript-common');

const app = express();

const corsOptions = {
    origin: '*',
};
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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

app.use(errorHandler);

export { app };
