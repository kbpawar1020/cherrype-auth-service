import axios from 'axios';
import db from '../models';
import { getNearByDoctors } from './query/query';

export const getGeoLocationByLatitudeAndLongitude = async (latitude: any, longitude: any) => {
    let level2 = { long_name: "", short_name: "", country: 'IN' };
    if (latitude && longitude) {
        const response = await axios.post(`${process.env.MAP_BASE_API}?latlng=${latitude},${longitude}&key=${process.env.MAP_API_KEY}`);
        const { data }: any = response;
        if (data?.results?.length > 0) {
            if (data?.results[0].address_components.length > 0) {
                level2 = data?.results[0].address_components.find((x: any) => x.types.includes("locality"));
                const locality = data?.results[0].address_components.find((x: any) => x.types.includes("sublocality_level_1") && x.types.includes("sublocality"));
                if (!level2) {
                    level2 = data?.results[0].address_components.find((x: any) => x.types.includes("administrative_area_level_3"));
                }
                if (level2) {
                    level2.country = data?.results[0].address_components.find((x: any) => x.types.includes("country"));
                    level2.long_name = locality ? `${locality.long_name}, ${level2.long_name}` : level2.long_name;
                } else {
                    level2 = { long_name: locality ? locality.long_name : "", short_name: "", country: 'IN' };
                }
            }
        }
    }
    return { level2 }
}

export const getNearDoctors = async (latitude: any, longitude: any, kilometers: any) =>
    db.sequelize.query(getNearByDoctors(longitude, latitude, kilometers), { type: db.Sequelize.QueryTypes.SELECT })
