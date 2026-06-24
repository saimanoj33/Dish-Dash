const mongoose = require('mongoose');

const uri = "mongodb+srv://kumarsaimanoj283_db_user:ebIBEU75ywOPcm5c@cluster0.cfiipf3.mongodb.net/?appName=Cluster0";

// Try connecting using mongoose with IPv4 explicitly
mongoose.connect(uri, { family: 4 })
  .then(() => {
    console.log("Connected successfully to SRV URI using IPv4");
    process.exit(0);
  })
  .catch(err => {
    console.error("SRV connection failed", err.message);
    process.exit(1);
  });
