const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");
require('dotenv').config

const connectDB = require("./db");
const Token = require("./model");

const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const app = express();
app.use(cors());
app.use(express.json());

const uri = process.env.MONGO_URI;

app.post("/save-token", async (req, res) => {
    const { token } = req.body;
    if (!token) {
        return res.status(400).json({ error: "Token is required" });
    }
    try {
        await Token.updateOne({ token }, { token }, { upsert: true });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: "Failed to save token", error: error.message });
    }  
});

app.post("/send", async (req, res) => {
  const { title, body } = req.body
  if (!title || !body) return res.status(400).json({ message: "Title and body required" });

  const tokens = await Token.find();  
  if (!tokens || tokens.length === 0) return res.status(400).json({ message: "No token" }); 

  try {
    if (tokens.length === 1) {
      await admin.messaging().send({
        token: tokens[0].token,
        notification: {
          title,
          body
        }
      });
      return res.json({ success: true, sentTo: 1 });
    }

    const response = await admin.messaging().sendEachForMulticast({
      notification: {
        title,
        body
      },
      tokens: tokens.map(t => t.token)
    });

    res.json({
      success: true,
      successCount: response.successCount,
      failureCount: response.failureCount
    });
  } catch (error) {    
    res.status(500).json({ error: "Internal Server Error" + error.message });
  }  
});

const initializeServerAndDB = async () => {
    try {
        await connectDB();
        app.listen(5000, () => {
            console.log("Backend running on port 5000");
        });
    } catch (error) {
        
    }
};

initializeServerAndDB();

