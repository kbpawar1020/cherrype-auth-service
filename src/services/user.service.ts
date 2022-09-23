import { WhereOptions } from 'sequelize/types';
import db from '../models';
import { getPasswordHash } from '../shared/utils/auth-utils';

const User: any = db.user;
const UserDetails: any = db.userDetails;
const Patient: any = db.patient;
const Staff: any = db.staff;

export const createUser = async (body: any) => {
    const { firstName, middleName, lastName, phoneNumber, email, password, active, gender,
        profilePicture, addressLine1, addressLine2, city, state, country, dob, maritalStatus, emergencyContact,
        bloodGroup, height, weight, specialization, yearsOfExperience, typeOfUser } = body;
    const hashedPassword = await getPasswordHash(password);
    let returnMsg
    const user = await User.findOne({ where: { phoneNumber } })

    if (!user) {
        const data = await User.create({
            firstName,
            middleName,
            lastName,
            phoneNumber,
            email,
            password: hashedPassword,
            active
        });
        await UserDetails.create({
            userId: data.id,
            gender,
            profilePicture,
            addressLine1,
            addressLine2,
            city,
            state,
            country,
            dob,
            maritalStatus,
            emergencyContact
        });

        if (typeOfUser === "patient") {
            return await Patient.create({
                userId: data.id,
                bloodGroup,
                height,
                weight
            });
        }
        if (typeOfUser === "staff") {
            await Staff.create({
                userId: data.id,
                specialization,
                yearsOfExperience
            })
        }

        returnMsg = { message: "User added successfully" }
    }
    if (user) {
        await User.update({
            firstName,
            middleName,
            lastName,
            phoneNumber,
            email,
            password: hashedPassword,
            active
        }, {
            where: {
                id: user.id
            }
        });

        await UserDetails.update({
            userId: user.userId,
            gender,
            profilePicture,
            addressLine1,
            addressLine2,
            city,
            state,
            country,
            dob,
            maritalStatus,
            emergencyContact
        }, {
            where: {
                userId: user.id
            }
        });

        if (typeOfUser === "patient") {
            return await Patient.update({
                userId: user.id,
                bloodGroup,
                height,
                weight
            }, {
                where: {
                    userId: user.id
                }
            });
        }
        if (typeOfUser === "staff") {
            await Staff.update({
                userId: user.id,
                specialization,
                yearsOfExperience
            }, {
                where: {
                    userId: user.id
                }
            })
        }

        returnMsg = { message: "User updated successfully" }
    }
    return returnMsg

};

export const getAllUsers = async () => await User.findAll();

export const getUser = async (filter: WhereOptions) =>
    await User.findOne({
        where: filter,
    });

export const getUserByEmailId = async (filter: WhereOptions) =>
    await User.scope('withPassword').findOne({ where: filter });

export const findOrCreateUser = async (filter: WhereOptions) =>
    await User.findOrCreate({ where: filter });