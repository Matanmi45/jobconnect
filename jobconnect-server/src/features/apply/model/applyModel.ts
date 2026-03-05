import {Schema, Types, model} from "mongoose";
import {ApplyStatus} from "#/utils/enumModel.ts";

export interface IApply {
    candidate: Types.ObjectId;
    job: Types.ObjectId;
    applyDate: Date;
    status: ApplyStatus;
}

const ApplySchema = new Schema<IApply>(
    {
        candidate: { type: Schema.Types.ObjectId, ref: "CandidateProfile", required: true },
        job: { type: Schema.Types.ObjectId, ref: "Job", required: true },
        applyDate: { type: Date, default: Date.now },
        status: { type: String, enum: Object.values(ApplyStatus), default: ApplyStatus.PENDING }
    },
    { timestamps: true }
);

ApplySchema.index({ candidate: 1, job: 1 }, { unique: true });
ApplySchema.index({ job: 1 });
export const ApplyModel = model<IApply>("Apply", ApplySchema);