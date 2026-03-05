import {model, Schema, Types} from "mongoose";

export interface ICompany {
    user: Types.ObjectId;
    name: string;
    description: string;
    teamSize: number;
    establishmentDate: Date;
    views: number;
    websiteUrl?: string;
    isApproved: boolean;
    mapLink?: string;
    address?: string;
    industries: string[];
    images: string[];
}

const CompanySchema = new Schema<ICompany>(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
        name: { type: String, required: true, index: true },
        description: { type: String, required: true },
        teamSize: { type: Number, default: 50 },
        establishmentDate: Date,
        views: { type: Number, default: 0 },
        websiteUrl: String,
        isApproved: { type: Boolean, default: false },
        mapLink: String,
        address: String,
        industries: [{ type: String }],
        images: [{ type: String }]
    },
    { timestamps: true }
);

CompanySchema.index({ industries: 1 });
export const CompanyModel = model<ICompany>("Company", CompanySchema);