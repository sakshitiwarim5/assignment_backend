require('dotenv').config();
const express = require('express');
const podRoutes = require('./routes/podsRoutes'); 
const bookpodRoute = require('./routes/bookpodRoute');
const connectDB = require('./utils/dbConnection');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors({
  origin:'http://localhost:3000',
  credentials:true
}));
app.use('/api/pods', podRoutes);
app.use('/api/pods/',bookpodRoute);

const startSever = async () =>{
  try{
       await connectDB();
  app.listen(5000, () => {
    console.log("Server Connected");
  });
  }catch(error){
    console.log("Error:" +error.message);
    process.exit(1);
  }
}
startSever();