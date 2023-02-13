export const getNearByDoctors = (longitude: any, latitude: any) => `select * from (select u.id,u."firstName",u."lastName",u."phoneNumber", u.email,
u."roleId", u.active, d."consultationFee", d."followUpFee", d."pgKeyId", d."pgKeySecrete", d."pgAccountId", d."upiId", ud.gender, ud."profilePicture", ud."addressLine1", ud."addressLine2", ud.city, ud."pinCode", ud.state, ud.country, ud.dob,
ud."emergencyContact", ud."mapUrl", ud.latitude, ud.longitude, s."imaNo", s.specialization, s."yearsOfExperience", s."avgRating", s.about,
ROUND(ST_DistanceSphere(ST_MakePoint(${Number(longitude)}, ${Number(latitude)}), ST_MakePoint(ud.longitude, ud.latitude))*0.001) as kilometers
from users u left outer JOIN "userDetails" ud ON u.id = ud."userId" and u.active = 'true' and u."typeOfUser" = 'STAFF'
left outer join doctors d on u.id = d."userId" left outer join staffs s on u.id= s."userId" order by kilometers asc) as nearest where kilometers < 25`

export const getDoctorBasedOnFilters = (searchKey: any) => {
    const searchKeyWords = searchKey.split(' ');
    let filterQuery = '';
    for (let i = 0; i < searchKeyWords.length; i++) {
        const word = searchKeyWords[i];
        const filterQueryPart = `u."firstName" ilike '%${word}%' or u."lastName"  ilike '%${word}%' or s.specialization  ilike '%${word}%' or ud."addressLine1" ilike '%${word}%' 
        or ud."addressLine2" ilike '%${word}%' or ud."city" ilike '%${word}%' or ud.state ilike '%${word}%' or ud.country ilike '%${word}%'`;
        filterQuery = i === 0 ? filterQueryPart : `${filterQuery} or ${filterQueryPart}`;
    }

    return `select u.id, u."firstName" , u."lastName", s."specialization", s."yearsOfExperience", 
    ud."addressLine1" , ud."addressLine2" ,ud."city" , ud."state" , ud."country", ud."profilePicture", d."consultationFee"  
    from users u
    left outer join staffs s on u."id" = s."userId" 
    left outer join "userDetails" ud on u."id" = ud."userId" 
    left outer join doctors d on u."id" = d."userId" 
    where "typeOfUser" = 'STAFF' and u."roleId" = 2 and u.deleted = false and u.active = true 
    and  ${filterQuery}`;
}