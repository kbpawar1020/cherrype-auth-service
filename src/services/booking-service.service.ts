var axios = require('axios');
var data = '';


export const getHospitalList = async () => {
    var config = {
        method: 'get',
        url: `${process.env.BOOKING_SERVICE_URL}/master-data/hospitals/`,
        headers: {
            'Content-Type': 'application/json',
        },
    };

    return await axios(config);
}