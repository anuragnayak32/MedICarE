import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://anayak2059_db_user:gdK4fK4q8MIz81FD@cluster0.3zgkw9u.mongodb.net/MediCare")
    .then(() => {
        console.log("MongoDB connected successfully")
    })

}
    