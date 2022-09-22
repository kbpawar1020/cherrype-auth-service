//export const EMPTY_ROUTE = '/';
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

export const EMPTY_ROUTE = {
    CREATEUSER:'/create-user',
    GETALLUSER:'/get-all-user',
    GETUSER:'/get-user',
    GETUSERBYEMAILID:'/get-user-by-email-id',
    FINDORCREATEUSER:'/find-or-create-user',

    //Doctors

    CREATEDOCTOR:'/create-doctor'

}