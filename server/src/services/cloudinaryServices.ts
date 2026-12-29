import { TransactionType } from "../interfaces/transaction";
import cloudinary from "../configurations/cloudinary";

export const cloudinaryFileUrl = async (file: File, type: TransactionType ) => {try{
    console.log("Trying to upload file here");

    let folderName = type === "Expense" ? "expenses" : "incomes"
    const uploaded = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({
            folder: folderName
        }, (error, result) => {
            if(error) {
                reject(error)
            }else{
                resolve(result)
            }
        }).end((file as any).buffer);
    });

    
    const fileUrl = (uploaded as any).secure_url;
    return fileUrl;

    }catch(error){
        console.error("Error uploading file to cloudinary", error);
        throw new Error(`Error uploading file to cloudinary: ${error}`)
    }

}