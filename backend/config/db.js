import mongoose from "mongoose";
// import { configDotenv } from "dotenv";
// const  mongooseUrl  = process.env.mongooseUrl
const connectDB = async () =>{
    try {
         
        await mongoose.connect(process.env.mongooseUrl,{})
        console.log('COnnected To MongoDB')
    } catch (error) {
        console.log('We have an error', error.message)
        process.exit(1)
    }
}
export default connectDB