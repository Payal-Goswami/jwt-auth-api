import mongoose from 'mongoose';
export default async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");
    }catch(e){
        console.log("Failed to connect!");
    }
}
