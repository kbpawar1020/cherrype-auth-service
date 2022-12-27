export const getNearByDoctors = (longitude: any, latitude: any) => `select u.*,ud.*,ROUND(ST_DistanceSphere(ST_MakePoint(${longitude}, ${latitude}), ST_MakePoint(longitude, latitude))*0.001) as kilometers
from users u 
left outer JOIN "userDetails" ud ON u.id = ud."userId" and u.active = 'true'
order by kilometers asc`