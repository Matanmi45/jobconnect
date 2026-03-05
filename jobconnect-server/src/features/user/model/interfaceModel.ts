import mongoose, {Types} from 'mongoose';
import {Role} from "#/utils/enumModel.ts";

export interface IPermission {
    name: string; // VIEW_DASHBOARD
    method: string;
    path: string;
    description?: string; // This action can view a dashboard page
}

export interface IRole {
    name: string;
    description?: string;
    permissions: IPermission[];
}

export interface IUser {
    username: string;
    email: string;
    password: string;
    isEmailVerified: boolean;
    refreshToken?: string;
    forgetPasswordToken?: string;
    forgetPasswordExpired?: Date;
    emailVerificationToken?: string;
    emailVerificationExpired?: Date;
    isEnabled2FA: boolean;
    isActive: boolean;
    roles: IRole[];
    status: boolean;
    candidateProfile?: Types.ObjectId;
}

