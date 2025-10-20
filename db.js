
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// load env configuration  mongodb+srv://sundramkumar9896:<db_password>@cluster1.udcppv5.mongodb.net/
dotenv.config();

const connectDB = async () => {//mongodb+srv://sundramkumar9896:n36Bjfty4rCH0wPl@cluster1.udcppv5.mongodb.net/
try{
  const conn = await mongoose.connect(`mongodb+srv://sundramkumar9896:KPPQoE3lT0LNotVL@cluster1.udcppv5.mongodb.net/` , {
  useNewUrlParser: true,
  });
  console.log(`MongoDB Connected: {conn.connection.host}`);
}
catch(error){
 console.error(error.message);
 process.exit(1);
}

}

module.exports = connectDB;