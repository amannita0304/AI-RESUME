const  mongoose =  require("mongoose")

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to MongoDB")    
    }
    catch(err){
        console.error("Error connecting to MongoDb",err);
    }
}

module.exports = connectDB;