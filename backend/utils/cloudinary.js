import {v2 as cloudinary} from "cloudinary";
import fs from "fs";


//configure cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,

});


//to upload files to cloudinary
export async function uploadToCloudinary(filePath, folder = "Doctor") {
    try {
        const result = await cloudinary.uploader.upload(filePath, {
            folder,
            resource_type: "image"
        });

        //delete or remove  the file from local storage after uploading to cloudinary
        if (fs.existsSync(filePath)){
        fs.unlinkSync(filePath);
        }
        return result;

    } catch (error) {
        console.error("Error uploading to Cloudinary:", error);
        throw error;
    }
}

//to delete image present in cloudinary if user removes from UI or update the image

export async function deleteFromCloudinary(publicId) {
    try {
        if(!publicId)  return;
        await cloudinary.uploader.destroy(publicId);
    } catch (error) {
        console.error("Error deleting from Cloudinary:", error);
        throw error;
    }
}

export default cloudinary;