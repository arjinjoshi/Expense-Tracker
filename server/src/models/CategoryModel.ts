import {Schema, model, Types, Document} from "mongoose";
import { TransactionType } from "../interfaces/transaction";

export interface ICategory extends Document {
    name: string;
    description: string;
    type: TransactionType
}

export const TransactionTypeValues: TransactionType[] = ["Income", "Expense"]

const categorySchema = new Schema<ICategory>({
    name: {
        type: String,
        unique: true,
        required: true
    },
    description: {
        type: String, 
        required: true
    },
    type: {
        type: String,
        enum: TransactionTypeValues,
        required: true
    }
}, {
    timestamps: true,
    toJSON: {
        transform: (_, ret) => {
            const {_id, __v, ...rest} = ret;
            return {
                id: _id,
                ...rest
            }
        }
    }
})

const CategoryModel = model<ICategory>("Category", categorySchema);

export default CategoryModel;