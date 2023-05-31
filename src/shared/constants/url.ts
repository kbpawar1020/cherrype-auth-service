import { onboardUploadStorage } from "../../services/aws.service";

export const EMPTY_ROUTE = '/';
export const ID_ROUTE = '/:id';
export const BASE_URL = '/v1/';
export const SEARCH_ROUTE = '/search';
export const DOCTOR_ROUTE = '/recent/doctor'
export const STAFF_ROUTE = '/doctor/:doctorId';
export const NAME_ROUTE = '/get-userlist-by-userids';
export const ADMIN_ROUTE = '/admin';
export const REVIEW_COMMENT = '/review-comment/:doctorId';
export const GET_RATING = '/rating/:doctorId';
export const ONBOARD_FORM = '/doctor/basic-info';
export const ONBOARD_ADV_FORM = '/doctor/advance/:token';
export const SEND_EMAIL = '/send-email/:id'
export const ONBOARD_DOCTOR_LIST = '/doctors'
export const SUBSCRIBE_ROUTE = '/subscribe'
export const GET_ONBOARDING_LIST = '/doctor/onboard-list'
export const ONBOARD_DOCTOR = '/doctor/confirm'
export const SET_PASSWORD = '/doctor/setup-account/:token'
export const QR_ROUTE = '/regenerate/qr-code/:id';
export const GET_QR_ROUTE = '/get/qrcode/:id';
export const ACTIVE_INACTIVE = '/active-inactive/:id'
export const NEAR = '/near';
export const ALL = '/all';
export const GEO_LOCATION = '/geo-location';
export const HOSPITAL_DELETE = '/hospital-delete'
export const SET_PRIMARY = '/primary-hospital'
export const SYMPTOMS = '/symptoms/:symptom';
export const SYMPTOMS_TYPES = '/symptom/types';
export const FAQ = '/faq';
export const BANNER = '/banner';
export const SPECIALIZATION = '/specialization';

export const BASE_ROUTES = {
    HEALTH_CHECK: `${BASE_URL}healthcheck`,
    AUTH: `${BASE_URL}auth`,
    USERS: `${BASE_URL}users`,
    DOCTOR: `${BASE_URL}doctors`,
    STAFF: `${BASE_URL}staff`,
    ROLE: `${BASE_URL}roles`,
    UPLOAD: `${BASE_URL}upload`,
    REVIEW: `${BASE_URL}review`,
    WEBSITE: `${BASE_URL}website`,
    ONBOARD: `${BASE_URL}onboard`,
    ONBOARD_DATA: `${BASE_URL}onboard-doctor`,
    PUSH_NOTIFICATION: `${BASE_URL}push-notification`,
    FEEDBACK: `${BASE_URL}feedback`,
    DOCTOR_HOSPITAL: `${BASE_URL}doctor-hospital`,
    LOCATION: `${BASE_URL}location`,
    TESTIMONIAL: `${BASE_URL}testimonial`,
    FAQ: `${BASE_URL}faq`,
};

export const ROUTES = {
    PING: '/ping',
    TOKEN: '/token',
    OTP_INIT: '/otp/init',
    OTP_VERIFY: '/otp/verify',
    TOKEN_REFRESH: '/token/refresh',
    CURRENT_USER: '/currentuser',
    CURRENT_USER_PERMISSION: '/currentuser/permission',
    FORGOT_PASSWORD: '/account/password/reset',
    TOKEN_APPLICATION: '/token/application'
};

export const cpUpload = onboardUploadStorage.fields([{ name: 'accountFile', maxCount: 1 }, { name: 'ifscFile', maxCount: 1 }
    , { name: 'registrationFile', maxCount: 1 }, { name: 'panCardFile', maxCount: 1 }, { name: 'shopActFile', maxCount: 1 }])