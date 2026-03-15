require('dotenv').config();

const app = require ('./src/app.js');
const connectDB = require('./src/config/db.js');

connectDB();

app.listen(2101,()=>{
    console.log("Server is running on port 2101");
})