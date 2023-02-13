import { NextFunction, Request, Response } from 'express';
import { uploadQuickResponseCodeToS3 } from '../services/aws.service';
import {
    addQuickResponseCode,
    generateQR,
    qrImage,
    regenerateQR,
    updateRegenerateQuickResponseCode,
} from '../services/quick-response-code.service';
import { getRoleByName } from '../services/role.service';
import { getDoctorById } from '../services/staff.service';
import {
    createUser,
    deleteUser,
    getAllUsers,
    editUser,
    getUserDetails,
    getUserDetailsByUserIds,
    getAdminList,
    checkEmailAndPhoneNumberExits,
    editActiveInactiveDoctor,
} from '../services/user.service';
import { DOCTOR, PATIENT, QR_TYPES } from '../shared/constants/common-constants';
import { faqList } from '../shared/constants/faq';

export const handleCreateUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { roleId, typeOfUser, email, phoneNumber, userId, appointmentCreation } = req.body;
        const isEmailAndPhoneNumberExits = !userId ? await checkEmailAndPhoneNumberExits(typeOfUser, email, phoneNumber) : { user: null, status: false }
        if (isEmailAndPhoneNumberExits.status) {
            if (appointmentCreation) {
                res.status(200).json({
                    status: false,
                    message: typeOfUser !== PATIENT ? "Email already exits" : "PhoneNumber already exits",
                    patientId: isEmailAndPhoneNumberExits?.user?.id
                })
            } else {
                res.status(500).json({
                    status: false,
                    message: typeOfUser !== PATIENT ? "Email already exits" : "PhoneNumber already exits",
                })
            }
        } else {
            const userData = await createUser(req.body);
            if (userData?.data?.length > 0 && userData?.data[0] === 1) {
                res.status(200).json(userData);
                return;
            }
            if (!userData?.data?.dataValues?.id) {
                res.status(500).json({
                    message: 'Error ocurred while creating user.',
                });
                return;
            }
            const role = await getRoleByName(DOCTOR);
            if (roleId !== role.id) {
                res.status(200).json(userData);
                return;
            }
            const doctorUpiId = userData.doctor?.dataValues?.upiId
            const doctorfirstName = userData?.data?.dataValues?.firstName
            const doctorLastName = userData?.data?.dataValues?.lastName
            const doctorName = `${doctorfirstName} ${doctorLastName}`
            const doctorId = userData?.data?.dataValues?.id;
            const currency = 'INR';
            const qrCodeBuffer = await generateQR(doctorUpiId, doctorName, currency, doctorId);

            if (qrCodeBuffer) {
                const s3UploadResponse = await uploadQuickResponseCodeToS3(
                    `QR-${doctorId}`,
                    qrCodeBuffer
                );
                if (s3UploadResponse?.Location) {
                    await addQuickResponseCode(
                        s3UploadResponse.Location,
                        doctorId,
                        QR_TYPES.DOCTOR
                    );
                    res.status(200).json({ userData });
                    return;
                }
            }
            res.status(500).json({
                message: 'User created but error in generating QR code.',
            });
        }
    } catch (ex) {
        next(ex);
    }
};

export const handleGetQrCode = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;
        const data = await getDoctorById(id)
        const doctorUpiId = data.doctor?.dataValues?.upiId
        const doctorfirstName = data?.dataValues?.firstName
        const doctorLastName = data?.dataValues?.lastName
        const doctorName = `${doctorfirstName} ${doctorLastName}`
        const doctorId = id;
        const qrCode = await qrImage(doctorUpiId, doctorName, doctorId)
        res.setHeader('Content-Type', 'application/png')
        res.status(200).send({ qrCode })
    } catch (ex) {
        next(ex);
    }
}

export const handleGetAllUsers = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const allUser = await getAllUsers();
        res.status(200).json(allUser);
    } catch (ex) {
        next(ex);
    }
};

export const handleGetUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const User = await getUserDetails({ id: req.params.id });
        res.status(200).json(User);
    } catch (ex) {
        next(ex);
    }
};

export const handleDeleteUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await deleteUser(req.params);
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (ex) {
        next(ex);
    }
};

export const handleEditUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        await editUser(req, next);
        res.status(200).json({ message: 'User Edited successfully.' });
    } catch (ex) {
        next(ex);
    }
};

export const handleGetUserDetails = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const data = await getUserDetailsByUserIds(req.body);
        res.status(200).json({ data });
    } catch (ex) {
        next(ex);
    }
};

export const handleGetAdminList = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const pageSize = Number(req.query.pageSize) || 10;
        const pageNumber = Number(req.query.pageNumber) || 1;
        const data = await getAdminList(pageSize, pageNumber);
        res.status(200).json({ data });
    } catch (ex) {
        next(ex);
    }
};

export const handleRegenerateQrCode = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;
        const data = await getDoctorById(id);
        const doctorUpiId = data.doctor?.dataValues?.upiId
        const doctorfirstName = data?.dataValues?.firstName
        const doctorLastName = data?.dataValues?.lastName
        const doctorName = `${doctorfirstName} ${doctorLastName}`
        const doctorId = id;
        const currency = 'INR';

        const qrCodeBuffer = await regenerateQR(doctorUpiId, doctorName, currency, doctorId);

        if (qrCodeBuffer) {
            const s3UploadResponse = await uploadQuickResponseCodeToS3(
                `QR-${doctorId}`,
                qrCodeBuffer
            );
            if (s3UploadResponse?.Location) {
                await updateRegenerateQuickResponseCode(
                    s3UploadResponse.key,
                    doctorId,
                    QR_TYPES.DOCTOR
                );
            }
        }
        res.status(200).json({ message: 'QR Code Updated Successfully' });
    } catch (ex) {
        next(ex);
    }
}

export const handleChangeActiveInactiveDoctor = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { active } = req.body;
        const { id } = req.params;
        const response = await editActiveInactiveDoctor(active, id);
        res.status(200).json({ data: response, message: 'Updated successfully' });
    } catch (ex) {
        next(ex);
    }
}

export const handleGetFAQDetails = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const response = faqList;
        res.status(200).json({ data: response, message: 'FAQ Details' });

    } catch (ex) {
        next(ex);
    }
}