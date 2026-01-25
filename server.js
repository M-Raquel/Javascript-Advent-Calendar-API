require("dotenv").config();
//Only function of this file is to start the server. 
const app = require("./app");

// Load enviroment variables
const PORT = process.env.PORT || 5068;

//Log a message so you know the server is running
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});