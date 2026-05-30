const axios = require("axios");

const askAI = async (message) => {

  try {

    const response = await axios.post(
      "https://router.huggingface.co/v1/chat/completions",
      {
        model: "meta-llama/Meta-Llama-3-8B-Instruct",
        messages: [
          {
            role: "user",
            content: message
          }
        ],
        max_tokens: 200
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content;

  } catch (error) {

    console.error("AI Error:", error.response?.data || error.message);
    return "Sorry, AI service is currently unavailable.";

  }

};

module.exports = { askAI };