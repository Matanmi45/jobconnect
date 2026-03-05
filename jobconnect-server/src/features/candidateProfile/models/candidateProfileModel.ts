import {Level, Degree, Gender} from "#/utils/enumModel.ts";
import {Model, model, Schema, Types} from "mongoose";

interface ICandidateLanguage {
    name: string;
    level: Level;
}

interface ICandidateEducation {
    school: string;
    major: string;
    degree: Degree;
    yearStart: number;
    yearEnd: number;
}

interface ICandidateExperience {
    company: string;
    department: string;
    startDate: Date;
    endDate?: Date;
    responsibilities: string;
}

export interface ICandidateProfile {
    user: Types.ObjectId;
    fullName: string;
    gender: Gender;
    phone: string;
    cv: string;
    birthdate: Date;
    address: string;
    openToWork: boolean;
    status: boolean;

    languages: ICandidateLanguage[];
    skills: string[];
    educations: ICandidateEducation[];
    experiences: ICandidateExperience[];
}

type THydratedUserDocument = {
    languages?: Types.DocumentArray<ICandidateLanguage>
    educations?: Types.DocumentArray<ICandidateEducation>,
    experiences?: Types.DocumentArray<ICandidateExperience>
}

type ICandidateProfileModelType = Model<ICandidateProfile, {},{},{},THydratedUserDocument>;

const CandidateProfileSchema = new Schema<ICandidateProfile>(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
        fullName: { type: String, required: true },
        gender: { type: String, enum: Object.values(Gender), required: true },
        phone: { type: String, required: true },
        cv: { type: String, required: true },
        birthdate: { type: Date, required: true },
        address: { type: String, required: true },
        openToWork: { type: Boolean, default: false },
        status: { type: Boolean, default: true },

        languages: [
            {
                name: String,
                level: { type: String, enum: Object.values(Level) }
            }
        ],
        skills: [{ type: String }],
        educations: [
            {
                school: String,
                major: String,
                degree: { type: String, enum: Object.values(Degree) },
                yearStart: Number,
                yearEnd: Number
            }
        ],
        experiences: [
            {
                company: String,
                department: String,
                startDate: Date,
                endDate: Date,
                responsibilities: String
            }
        ]
    },
    { timestamps: true }
);

CandidateProfileSchema.index({ skills: 1 });
export const CandidateProfileModel = model<ICandidateProfile, ICandidateProfileModelType>(
    "CandidateProfile",
    CandidateProfileSchema
);