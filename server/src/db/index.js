import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        const conn = await mongoose.connect(`${process.env.MONGO_URI}`);
        console.log(`MONGOOSE CONNECTED : DB HOST ${conn.connection.host}`);
    } catch (error) {
        console.log("MONGOOSE CONNECT DB ERROR :",error);
        process.exit(1);
    }
}

export {connectDB};