export const EMPTY_ROUTE = '/';
export const ID_ROUTE = '/:id';
export const BASE_URL = '/v1/';
export const SEARCH_ROUTE = '/search';
export const ROLES_ROUTE = '/role';

export const BASE_ROUTES = {
    HEALTH_CHECK: `${BASE_URL}healthcheck`,
    AUTH: `${BASE_URL}auth`,
    USERS: `${BASE_URL}users`,
    DOCTOR: `${BASE_URL}doctors`,
    STAFF: `${BASE_URL}staff`,
    ROLE: `${BASE_URL}role`
};

export const ROUTES = {
    PING: '/ping',
    TOKEN: '/token',
    OTP_INIT: '/otp/init',
    OTP_VERIFY: '/otp/verify',
    TOKEN_REFRESH: '/token/refresh',
    CURRENT_USER: '/currentuser',
};
