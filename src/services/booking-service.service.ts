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

export const getHospitalById = async (hospitalId: any, authorizationToken: string) => {
    const config = {
        method: 'get',
        url: `${process.env.BOOKING_SERVICE_URL}/hospitals/${hospitalId}`,
        headers: {
            Authorization: authorizationToken,
        },
    };

    return await axios(config);
}

export const getAllTimeSlots = async (authorizationToken: string) => {
    const config = {
        method: 'get',
        url: `${process.env.BOOKING_SERVICE_URL}/timeslot/`,
        headers: {
            Authorization: authorizationToken
        }
    };
    return await axios(config);
}

export const getAllTimeSlotsByDoctorId = async (doctorId: any, authorizationToken: string) => {
    const config = {
        method: 'get',
        url: `${process.env.BOOKING_SERVICE_URL}/timeslot/doctor/${doctorId}/all`,
        headers: {
            Authorization: authorizationToken
        }
    };
    return await axios(config);
}