const axios = require('axios');

export const getHospitalList = async () => {
    const config = {
        method: 'get',
        url: `${process.env.BOOKING_SERVICE_URL}/master-data/hospitals/`,
        headers: {
            'Content-Type': 'application/json',
        },
    };

    return await axios(config);
}

export const getHospitalById = async (hospitalId: any) => {
    const config = {
        method: 'get',
        url: `${process.env.BOOKING_SERVICE_URL}/master-data/hospitals/${hospitalId}`,
        headers: {
            Authorization: `${process.env.AUTHORIZATION_TOKEN}`,
            'Content-Type': 'application/json',
        },
    };
    return await axios(config);
}