import {
    Schema,
    model,
    Types,
    HydratedDocument,
    CallbackWithoutResultAndOptionalError,
    Callback,
    CallbackWithoutResult
} from "mongoose";
import {Role} from "#/utils/enumModel.ts";
import {IPermission, IRole, IUser} from "./interfaceModel.ts";
import bcrypt from "bcrypt";



export type UserDocument = HydratedDocument<IUser>;


const permissionSchema = new Schema<IPermission>({
    name: { type: String, required: true, unique: true },
    method: { type: String, required: true },
    path: { type: String, required: true },
    description: { type: String }
});

const roleSchema = new Schema<IRole>({
    name: { type: String, required: true, unique: true },
    description: { type: String },
    permissions: [{ type: Types.ObjectId, ref: 'Permission' }]
});

const userSchema = new Schema<IUser>(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, "Password is required"],
        },
        isEmailVerified: {
            type: Boolean,
            default: false,
        },
        refreshToken: {
            type: String,
        },
        forgetPasswordToken: {
            type: String,
        },
       forgetPasswordExpired: {
            type: Number,
       },
        emailVerificationToken: {
            type: String,
        },
        emailVerificationExpired: {
            type: Date,
        },
        isEnabled2FA: {
            type: Boolean,
            default: false,
        },
        roles: [
                {   type: Types.ObjectId,
                    ref: 'Role'
                }
                ],
        status: { type: Boolean, default: true },
        candidateProfile: { type: Schema.Types.ObjectId, ref: 'CandidateProfile' }
    },
    { timestamps: true,
        methods: {
            updateName(name: string) {
                this.username = name;
                return this.save();
            },
            async isPasswordCorrect (password: string) {
                return await bcrypt.compare(password, this.password);
            }

        },
    },

);

//Pre-save hook to hash user password
userSchema.pre(`save`, async function () {
    if (!this.isModified("password"))
    return;

    this.password = await bcrypt.hash(this.password, 10);

});


export const PermissionModel = model<IPermission>('Permission', permissionSchema);
export const RoleModel = model<IRole>('Role', roleSchema);
export const SchemaModel  = model<IUser>("User", userSchema);