import 'dotenv/config';
import app from './src/app.js';
import connectDB from './src/db/db.js'
const PORT=process.env.PORT;
try{
    connectDB();
}catch(e){
    console.log("Error in connecting with database", e);
}
app.listen(PORT, ()=>{
    console.log("Listening on port", PORT);
});
