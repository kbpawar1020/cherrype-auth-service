

import { NextFunction, Request, Response } from 'express';
import HTTPResponse from '../interfaces/http-response.success';
import { createDoctor } from '../services/doctor.service';
import { createUser } from '../services/user.service';

export const handleCreateDoctor = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { first_name,middle_name,last_name, phone_number, email, password, role_id,active,specialization,years_of_experience, } = req.body;
    try {
        const user = await createUser(first_name,middle_name,last_name, phone_number, email, password, role_id,active);
       if(user){
       await createDoctor(user.id,specialization,years_of_experience);
       }  

        res.status(200).json({msg:"doctor added successfully"});
    } catch (ex) {
        next(ex);
    }
};
