import {v2 as cloudinary} from "cloudinary";
import {envConfig} from "#/utils/config/envConfig.ts";


cloudinary.config({
    api_key: envConfig.cloudinary.apiKey,
    api_secret: envConfig.cloudinary.apiSecret,
    cloud_name: envConfig.cloudinary.cloudName,
});

export const uploadMedia = async (file: string) => {
    try {
        return await cloudinary.uploader.upload(file, {
            resource_type: "auto",
        });
    } catch (error) {
        console.log(error);
    }
};
export const deleteMediaFromCloudinary = async (publicId: string) => {
    try {
        await cloudinary.uploader.destroy(publicId);
    } catch (error) {
        console.log(error);
    }
};



