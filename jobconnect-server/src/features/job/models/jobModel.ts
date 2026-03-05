import {Schema, Types, model} from "mongoose";
import {JobStatus} from "#/utils/enumModel.ts";

export interface IJob {
    company: Types.ObjectId;
    postBy: Types.ObjectId;
    title: string;
    description: string;
    status: JobStatus;
    minSalary: number;
    maxSalary?: number;
    totalViews: number;
    isDeleted: boolean;
    skills: string[];
    benefits: string[];
}

const JobSchema = new Schema<IJob>(
    {
        company: { type: Schema.Types.ObjectId, ref: "Company", required: true, index: true },
        postBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
        title: { type: String, required: true, index: true },
        description: { type: String, required: true },
        status: { type: String, enum: Object.values(JobStatus), default: JobStatus.PENDING },
        minSalary: { type: Number, required: true },
        maxSalary: Number,
        totalViews: { type: Number, default: 0 },
        isDeleted: { type: Boolean, default: false },
        skills: [{ type: String }],
        benefits: [{ type: String }]
    },
    { timestamps: true }
);

JobSchema.index({ skills: 1 });
JobSchema.index({ status: 1 });
export const JobModel = model<IJob>("Job", JobSchema);