export const EMPTY_ROUTE = '/';
export const BASE_URL = '/v1/'; 

export const BASE_ROUTES = {
    HEALTH_CHECK: `${BASE_URL  }healthcheck`,
    AUTH: `${BASE_URL  }auth`,
    USERS: `${BASE_URL  }users`,
    DOCTOR:`${BASE_URL  }doctors`
};

export const ROUTES = {
    PING: '/ping',
    TOKEN: '/token',
    OTP_INIT: '/otp/init',
    OTP_VERIFY: '/otp/verify',
    TOKEN_REFRESH: '/token/refresh',
};

export const USER_ROUTE = {
    CREATEUSER:'/users',
    GETALLUSER:'/users',
    GETUSER:'/users/:id',
    GETUSERBYEMAILID:'/users/:emailId',
    FINDORCREATEUSER:'/users/find/:id',

    //Doctors

    CREATEDOCTOR:'/create-doctor'

}