export const getNearByDoctors = (longitude: any, latitude: any) => `select u.id,u."firstName",u."middleName",u."phoneNumber", u.email, u.active,d.*,
ud.*,ROUND(ST_DistanceSphere(ST_MakePoint(${longitude}, ${latitude}), ST_MakePoint(longitude, latitude))*0.001) as kilometers
from users u 
left outer JOIN "userDetails" ud ON u.id = ud."userId" and u.active = 'true' and u."typeOfUser" = 'STAFF'
left outer join doctors d on u.id = d."userId"
order by kilometers asc`