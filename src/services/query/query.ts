export const getNearByDoctors = (longitude: any, latitude: any, kilometers: any) => {
    let condition = `and kilometers< ${kilometers}`;
    let roundCondition = '-1';
    if (longitude && latitude) {
        roundCondition = `ROUND(ST_DistanceSphere(ST_MakePoint(${Number(longitude)}, ${Number(latitude)}), ST_MakePoint(dhh.h_longitude, dhh.h_latitude))*0.001)`
    }
    if (!kilometers) {
        condition = `limit 5`;
    }
    return `select * from (select  dhh."h_latitude", dhh."h_longitude",u.id,
u."firstName",u."lastName",u."phoneNumber", u.email, u."roleId", u.active, d."consultationFee", d."followUpFee", d."pgKeyId", d."pgKeySecrete", 
d."pgAccountId", d."upiId", ud.gender, ud."profilePicture", ud."addressLine1", ud."addressLine2", ud.city, ud."pinCode", ud.state, ud.country, ud.dob,
ud."emergencyContact", ud."mapUrl", ud.latitude, ud.longitude, s."imaNo", s.specialization, s."yearsOfExperience", s."avgRating", s.about,
${roundCondition} as kilometers,
dhh."isPrimary",pt."countT" from users u
left outer JOIN "userDetails" ud ON u.id = ud."userId" and u.active = 'true' and u."typeOfUser" = 'STAFF'
left outer join doctors d on u.id = d."userId" left outer join staffs s on u.id= s."userId" 
left outer join ( select COUNT(*) as "countT" ,"doctorId" from  "practiceTimes" group by "doctorId"  ) as pt on u.id=pt."doctorId"
left outer join   (select h.longitude as h_longitude ,h.latitude as h_latitude,dh."isPrimary",dh."doctorId" from "doctorHospitals" dh left outer join "hospitals" h on dh."hospitalId"=h.id
where dh."isPrimary"=true) as dhh on u.id=dhh."doctorId" where u.active = 'true' and u.deleted='false'			   
order by kilometers asc) as nearest where "countT">0 ${condition}`
}
export const getDoctorBasedOnFilters = (searchKey: any) =>
    `select u.id, u."firstName" , u."lastName", s."specialization", s."yearsOfExperience", 
    ud."addressLine1" , ud."addressLine2" ,ud."city" , ud."state" , ud."country", ud."profilePicture", d."consultationFee"  
    from users u
    left outer join staffs s on u."id" = s."userId" 
    left outer join "userDetails" ud on u."id" = ud."userId" 
    left outer join doctors d on u."id" = d."userId" 
    where "typeOfUser" = 'STAFF' and u."roleId" = 2 and u.deleted = false and u.active = true 
    and concat(u."firstName",' ',u."lastName",' ',s.specialization,' ',ud."addressLine1",' ',ud."addressLine2",
    ' ',ud."city",' ',ud.state,' ',ud.country,' ') ilike '%${searchKey}%'`;


export const getRecentDoctorsList = (userId: any) => `select a."doctorId",a."scheduledDate",u.id,u."firstName",u."lastName",u."createdAt",ud."profilePicture" ,ud."addressLine1" 
    ,ud."addressLine2" ,ud.city,s."yearsOfExperience" ,s.specialization ,s.qualification 
    from appointments a 
    left outer join "practiceTimes" pt on a."doctorId" = pt."doctorId"
    left outer join users u on a."doctorId" = u.id
    LEFT OUTER join "userDetails" ud on u.id  = ud."userId" 
    LEFT OUTER join staffs s on u.id = s."userId" 
    where a."userId" = '${userId}' and u."roleId" = 2  and u.deleted = false and u.active = true
    group by a."doctorId",u.id,ud.id,s.id,a."scheduledDate"
    order by a."scheduledDate" DESC`