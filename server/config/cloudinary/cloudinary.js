import dotenv from 'dotenv'
import cloudinary from 'cloudinary'


dotenv.config({
    path: process.env.NODE_ENV === "production" ? '.env.prod' : '.env.dev'
});

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary