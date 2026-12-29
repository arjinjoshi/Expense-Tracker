
import { CreateTransactionRequest } from "../interfaces/transaction";
import CategoryModel from "../models/CategoryModel";
import TransactionModel from "../models/TransactionModel";
import { cloudinaryFileUrl } from "./cloudinaryServices";

 export const createTransaction = async (data: CreateTransactionRequest, userId: string) => {
    const { type, category, description, amount, date, file } = data;

    const existingCategory = await CategoryModel.findOne({ name: category })

    if(!existingCategory){
        throw new Error("Category does not exist");
    }

    // If food is category, it is of "Expense" type
    // When sending request, we should be sending "Expense" as a category either through postman or FE
    if(existingCategory.type !== type){
        throw new Error("Category type does not match the transaction type")
    }

    let fileUrl = null;

    if(file){
        fileUrl = await cloudinaryFileUrl(file, type);
    }

    return await TransactionModel.create({
        userId,
        type,
        category: existingCategory._id,
        description,
        date: new Date(date),
        fileUrl,
        amount
    })

 }

 export const getAll = async() => {
    return await TransactionModel.find({});
 }