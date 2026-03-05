import {model, Schema, Types} from "mongoose";
import {OrderStatus} from "#/utils/enumModel.ts";

export interface IOrder {
    recruiter: Types.ObjectId;
    package: Types.ObjectId;
    totalPrice: number;
    status: OrderStatus;
    orderDate: Date;
}

const OrderSchema = new Schema<IOrder>({
    recruiter: { type: Schema.Types.ObjectId, ref: "User", required: true },
    package: { type: Schema.Types.ObjectId, ref: "Package", required: true },
    totalPrice: { type: Number, default: 0 },
    status: { type: String, enum: Object.values(OrderStatus), default: OrderStatus.PENDING },
    orderDate: { type: Date, default: Date.now }
});

OrderSchema.index({ recruiter: 1 });
export const OrderModel = model<IOrder>("Order", OrderSchema);