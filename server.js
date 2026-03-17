const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// LOCAL CONNECTION - No Internet needed!
const localURI = "mongodb://127.0.0.1:27017/apnaBazaarDB";

mongoose.connect(localURI)
  .then(() => {
    console.log("-----------------------------------------");
    console.log("Local MongoDB Connected Successfully! ✅");
    console.log("-----------------------------------------");
  })
  .catch(err => console.log("❌ Connection Error: ", err.message));

app.get('/', (req, res) => res.send("Local Server is running!"));

// Routes link karein
try {
    app.use('/api/products', require('./routes/productRoutes'));
} catch (e) {
    console.log("Note: productRoutes file abhi link nahi hui hai.");
}

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server chalu hai: http://localhost:${PORT} 🚀`);
});