import {model, Schema, Types} from "mongoose";

export interface IPackage {
    label: string;
    price: number;
    jobPostLimit: number;
    isActive: boolean;
}

const PackageSchema = new Schema<IPackage>({
    label: { type: String, required: true },
    price: { type: Number, required: true },
    jobPostLimit: { type: Number, required: true },
    isActive: { type: Boolean, default: true }
});

export interface IRecruiterPackage {
    recruiter: Types.ObjectId;
    package: Types.ObjectId;
    startDate: Date;
    endDate: Date;
}

const RecruiterPackageSchema = new Schema<IRecruiterPackage>({
    recruiter: { type: Schema.Types.ObjectId, ref: "User", required: true },
    package: { type: Schema.Types.ObjectId, ref: "Package", required: true },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, required: true }
});

RecruiterPackageSchema.index({ recruiter: 1 });
export const RecruiterPackageModel = model<IRecruiterPackage>(
    "RecruiterPackage",
    RecruiterPackageSchema
);

export const PackageModel = model<IPackage>("Package", PackageSchema);