const mongoose = require('mongoose');

const uri = "mongodb://kumarsaimanoj283_db_user:ebIBEU75ywOPcm5c@ac-vfrcsha-shard-00-00.cfiipf3.mongodb.net:27017,ac-vfrcsha-shard-00-01.cfiipf3.mongodb.net:27017,ac-vfrcsha-shard-00-02.cfiipf3.mongodb.net:27017/?ssl=true&replicaSet=atlas-11w7f8-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0";

// Try connecting using mongoose
mongoose.connect(uri)
  .then(() => {
    console.log("Connected successfully to direct URI");
    process.exit(0);
  })
  .catch(err => {
    console.error("Direct connection failed", err);
    process.exit(1);
  });
