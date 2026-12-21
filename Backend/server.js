require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/database");
const invokeGeminiAI=require("./src/services/ai.service");

connectDB();
// invokeGeminiAI();

const port = process.env.PORT || 3000;
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})