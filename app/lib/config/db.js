import mongoose from "mongoose"

export const ConnectDB = async  ()  => {
    await mongoose.connect('mongodb+srv://PujaKumari:puja123@cluster0.fiqbqvp.mongodb.net/')
    console.log("DB Connected");
}