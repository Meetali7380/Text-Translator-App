const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/translate", async (req, res) => {
  const { text, targetLang } = req.body;

  try {
    const options = {
      method: "POST",
      url: "https://google-translate1.p.rapidapi.com/language/translate/v2",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
        "X-RapidAPI-Key": 'bb4f76f0fbmshda5aa3d39cf8772p18a960jsn556490644668',
        "X-RapidAPI-Host": "google-translate1.p.rapidapi.com",
      },
      data: new URLSearchParams({
        q: text,
        target: targetLang,
        source: "en",
      }),
    };

    const response = await axios.request(options);
    res.json(response.data);
  } catch (error) {
    console.error("Backend Error:", error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || error.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
