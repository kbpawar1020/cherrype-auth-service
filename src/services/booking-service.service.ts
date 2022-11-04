let axios = require('axios');

export const getHospitalList = async () => {
    let config = {
        method: 'get',
        url: `${process.env.BOOKING_SERVICE_URL}/master-data/hospitals/`,
        headers: {
            'Content-Type': 'application/json',
        },
    };

    return await axios(config);
}