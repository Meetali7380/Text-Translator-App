import React, { useState } from "react";
import axios from "axios";

export default function Translator() {
  const [text, setText] = useState("");
  const [targetLang, setTargetLang] = useState("hi"); // Default Hindi
  const [translated, setTranslated] = useState("");
  const [loading, setLoading] = useState(false);

  const languages = [
    { code: "hi", name: "Hindi" },
    { code: "bn", name: "Bengali" },
    { code: "pa", name: "Punjabi" },
    { code: "fr", name: "French" },
    { code: "es", name: "Spanish" },
    { code: "de", name: "German" }
  ];

  const translateText = async () => {
    if (!text) return;
    setLoading(true);
    try {
      const options = {
        method: 'POST',
        url: 'https://google-translate1.p.rapidapi.com/language/translate/v2',
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          'Accept-Encoding': 'application/gzip',
          'X-RapidAPI-Key': bb4f76f0fbmshda5aa3d39cf8772p18a960jsn556490644668, // replace with your RapidAPI key
          'X-RapidAPI-Host':'google-translate1.p.rapidapi.com'
        },
        data: new URLSearchParams({
          q: text,
          target: targetLang,
          source: 'en'
        })
      };

      const response = await axios.request(options);
      setTranslated(response.data.data.translations[0].translatedText);
    } catch (error) {
      console.error(error);
      setTranslated("Error while translating");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">🌐 Text Translator</h1>

        <textarea
          className="w-full border rounded-lg p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="4"
          placeholder="Enter text in English"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <select
          className="w-full border rounded-lg p-2 mb-3"
          value={targetLang}
          onChange={(e) => setTargetLang(e.target.value)}
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>{lang.name}</option>
          ))}
        </select>

        <button
          onClick={translateText}
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition disabled:bg-gray-400"
        >
          {loading ? "Translating..." : "Translate"}
        </button>

        {translated && (
          <div className="mt-4 p-3 bg-gray-50 border rounded-lg">
            <h2 className="font-semibold mb-2">Translated Text:</h2>
            <p className="text-gray-800">{translated}</p>
          </div>
        )}
      </div>
    </div>
  );
}
