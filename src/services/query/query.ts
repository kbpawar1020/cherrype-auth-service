export const getNearByDoctors = (longitude: any, latitude: any) => `select * from (select u.id,u."firstName",u."lastName",u."phoneNumber", u.email, u."roleId", u.active, d.*,
ud.gender, ud."profilePicture", ud."addressLine1", ud."addressLine2", ud.city, ud."pinCode", ud.state, ud.country, ud.dob, ud."emergencyContact", ud."mapUrl", ud.latitude, ud.longitude, s."imaNo", s.specialization, s."yearsOfExperience", s."avgRating", s.about,ROUND(ST_DistanceSphere(ST_MakePoint(${Number(longitude)}, ${Number(latitude)}), ST_MakePoint(ud.longitude, ud.latitude))*0.001) as kilometers
from users u 
left outer JOIN "userDetails" ud ON u.id = ud."userId" and u.active = 'true' and u."typeOfUser" = 'STAFF'
left outer join doctors d on u.id = d."userId"
left outer join staffs s on u.id= s."userId"
order by kilometers asc) as nearest where kilometers < 25`